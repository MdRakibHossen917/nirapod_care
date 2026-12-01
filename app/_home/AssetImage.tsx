import type { ComponentPropsWithoutRef } from 'react';
import assets from './image-assets.json';

type Asset = keyof typeof assets;
type AssetImageProps = Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'srcSet' | 'width' | 'height'> & {
  asset: Asset;
  variants?: [Asset, string][];
};

export function AssetImage({ asset, variants, ...props }: AssetImageProps) {
  const { src, width, height } = assets[asset];
  const srcSet = variants?.map(([key, descriptor]) => `${assets[key].src} ${descriptor}`).join(', ');
  return <img {...props} src={src} width={width} height={height} srcSet={srcSet} />;
}
