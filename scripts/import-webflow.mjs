import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { parse } from 'parse5';
import { localizeSnapshot } from './localize-snapshot.mjs';

const source = new URL('https://nirapod-232959.webflow.io/');
const local = process.argv[2];
let html, originalUrl = source;
if (local) {
  html = await readFile(resolve(local), 'utf8');
} else {
  const response = await fetch(source, { signal: AbortSignal.timeout(45000), headers: { Accept: 'text/html', 'User-Agent': 'NirapodCareMigration/1.0' } });
  if (!response.ok) throw new Error(`Source returned HTTP ${response.status}. Save the published page source in Chrome and use the local-file import command in README.md.`);
  originalUrl = new URL(response.url);
  html = await response.text();
}
const doc = parse(html, { sourceCodeLocationInfo: true });
const elements = [];
function visit(node) {
  if (node.tagName) elements.push(node);
  for (const child of node.childNodes ?? []) visit(child);
  if (node.content) visit(node.content);
}
visit(doc);
const attrs = (node) => Object.fromEntries((node.attrs ?? []).map(a => [a.name, a.value]));
const webflow = elements.some(n => attrs(n)['data-wf-site'] || attrs(n)['data-wf-page']);
const hasCareJourney = /care-process|np-wheel/i.test(html);
if (!webflow || !hasCareJourney || !/<\/html\s*>/i.test(html)) throw new Error('This does not look like the complete published Nirapod page. Use the raw View Page Source, not a screenshot, login page, or Designer page. No existing snapshot was changed.');
const base = elements.find(n => n.tagName === 'base' && attrs(n).href);
const resourceBase = base ? new URL(attrs(base).href, originalUrl) : originalUrl;
const patches = [], changes = [], scripts = [], stylesheets = [], images = [];
const attrEscape = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const isRelative = value => value && !/^(?:[a-z][a-z\d+.-]*:|#)/i.test(value.trim());
function absolute(value) { return isRelative(value) ? new URL(value, resourceBase).href : value; }
function changeAttr(n, a, value) {
  if (value === a.value) return;
  const loc = n.sourceCodeLocation?.attrs?.[a.name];
  if (!loc) return;
  patches.push({ start:loc.startOffset,end:loc.endOffset,text:`${a.name}="${attrEscape(value)}"` });
  changes.push({ tag:n.tagName, attribute:a.name, from:a.value, to:value });
}
function cssUrls(value) {
  return value.replace(/url\(\s*(?:"([^"\n]*)"|'([^'\n]*)'|([^\s)]+))\s*\)/gi,(whole,dq,sq,bare)=>{
    const u=dq??sq??bare; return isRelative(u) ? `url("${absolute(u)}")` : whole;
  });
}
for (const n of elements) {
  const a=attrs(n);
  if(n.tagName==='script'&&a.src) scripts.push(absolute(a.src));
  if(n.tagName==='link'&&/stylesheet/i.test(a.rel??'')&&a.href) stylesheets.push(absolute(a.href));
  if(n.tagName==='img'&&a.src) images.push(absolute(a.src));
  for(const at of n.attrs??[]) {
    const v=at.value, key=at.name;
    if(['src','poster','data-src'].includes(key)) changeAttr(n,at,absolute(v));
    else if(key==='href'&&n.tagName==='link') changeAttr(n,at,absolute(v));
    else if(key==='href'&&n.tagName==='base') changeAttr(n,at,absolute(v));
    else if(key==='href'&&['a','area'].includes(n.tagName)&&v&&!v.startsWith('#')&&!/^(mailto:|tel:|javascript:|data:)/i.test(v)) {
      const url=new URL(v,resourceBase);
      // Keep homepage navigation inside the local snapshot; other pages are not imported.
      if(url.origin===source.origin&&['/','/index.html'].includes(url.pathname)) changeAttr(n,at,`/${url.search}${url.hash}`);
      else if(isRelative(v)) changeAttr(n,at,url.href);
    } else if(['srcset','data-srcset'].includes(key)&&!v.includes('data:')) {
      changeAttr(n,at,v.split(',').map(entry=>entry.trim().replace(/^\S+/,u=>absolute(u))).join(', '));
    } else if(key==='style') changeAttr(n,at,cssUrls(v));
  }
  if(n.tagName==='style') for(const child of n.childNodes??[]) {
    const loc=child.sourceCodeLocation;
    if(child.nodeName==='#text'&&loc){ const value=cssUrls(child.value); if(value!==child.value) patches.push({start:loc.startOffset,end:loc.endOffset,text:value}); }
  }
}
let result=html;
for(const patch of patches.sort((a,b)=>b.start-a.start)) result=result.slice(0,patch.start)+patch.text+result.slice(patch.end);
result = localizeSnapshot(result);
await mkdir('snapshot',{recursive:true});
await writeFile('snapshot/original.html',html,'utf8');
await writeFile('snapshot/index.html',result,'utf8');
const report={source:originalUrl.href,importedAt:new Date().toISOString(),sourceBytes:Buffer.byteLength(html),servedBytes:Buffer.byteLength(result),externalScripts:[...new Set(scripts)],stylesheets:[...new Set(stylesheets)],images:[...new Set(images)],urlChanges:changes,inlineScripts:elements.filter(n=>n.tagName==='script'&&!attrs(n).src).length,notes:['Original inline JavaScript and Webflow class/data attributes are preserved.','External assets remain hosted at their original URLs.','Only the homepage is imported. Other routes and backend services need separate migration.']};
await writeFile('snapshot/import-report.json',JSON.stringify(report,null,2),'utf8');
console.log(`Imported ${report.sourceBytes} bytes; ${report.inlineScripts} inline scripts, ${report.externalScripts.length} external scripts, ${report.stylesheets.length} stylesheets, ${report.images.length} image URLs. ${changes.length} URL adjustments.`);
console.log('Original saved to snapshot/original.html. Run npm.cmd run dev and open http://localhost:3000.');
