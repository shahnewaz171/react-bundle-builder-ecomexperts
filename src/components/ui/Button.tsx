import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import cn from '@/utils/cn';

const buttonVariants = cva('cursor-pointer disabled:cursor-not-allowed', {
  variants: {
    variant: {
      accordion:
        'flex w-full items-center justify-between border-y border-[rgba(31,31,31,0.5)] px-[15px] py-5',
      stepper:
        'grid h-5 w-5 place-items-center rounded bg-[#f0f4f7] text-[15px] leading-none text-[#525963] disabled:text-[#a8b2bd]',
      option:
        'flex h-[26px] items-center justify-center gap-[2px] rounded-[2px] border border-[#ccc] bg-white px-1 py-px font-gilroy-medium text-[10px] text-[#1f1f1f]',
      next: 'min-h-[39px] rounded-[7px] border border-[#4e2fd2] px-6 py-[5px] font-gilroy-semibold text-lg leading-6 text-[#4e2fd2] hover:bg-[#4e2fd2] hover:text-white max-md:text-[16px]',
      checkout:
        'col-span-full w-full rounded bg-[#4e2fd2] px-4 py-[13px] font-tt-norms-pro-bold text-[17px] font-bold text-white hover:bg-[#3d20bc]',
      text: 'col-span-full border-0 bg-transparent p-0 text-center font-gilroy-regular-italic text-sm text-[#484848] underline desktop:text-xs max-md:text-xs'
    },
    selected: {
      true: 'border-[#0aa288] bg-[#1DF0BB0A]',
      false: ''
    }
  }
});

type ButtonProps = ComponentProps<'button'> & VariantProps<typeof buttonVariants>;

const Button = ({ variant, selected, className, ...props }: ButtonProps) => (
  <button {...props} className={cn(buttonVariants({ variant, selected }), className)} />
);

export default Button;
