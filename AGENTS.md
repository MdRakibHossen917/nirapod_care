# Nirapod Care migration rules
Master: https://nirapod-232959.webflow.io/
Do not redesign. First run source import and local server. Preserve original HTML, CSS, script execution order, data attributes, responsive behavior, images and animation timings. Compare at matching viewport sizes, including forward and reverse care journey and hard refresh. Do not replace the root route with a recreated React page until the user approves visual parity. Report network, domain-bound runtime or asset issues explicitly. Avoid unrelated changes; do not deploy or push without approval.
