import type { ComponentProps } from 'react';

import cn from '@/utils/cn';

type ImageProps = Omit<ComponentProps<'img'>, 'alt'> & { alt: string };

const Image = ({ alt, className, ...props }: ImageProps) => (
  <img {...props} alt={alt} className={cn('object-contain', className)} />
);

export default Image;
