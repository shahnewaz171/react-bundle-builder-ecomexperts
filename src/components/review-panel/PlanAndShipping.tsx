import Image from '@/components/ui/Image';
import type { PlanSummary } from '@/types';

type PlanAndShippingProps = {
  plan: PlanSummary;
  children: React.ReactNode;
};

const PlanAndShipping = ({ plan, children }: PlanAndShippingProps) => {
  const { icon, oldPrice, price } = plan || {};

  return (
    <>
      <div className="flex flex-col gap-2 border-t border-[#ced6de] pt-3.75">
        <p className="text-xs leading-4 tracking-[0.36px] text-[#a8b2bd] uppercase">Plan</p>
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.25 font-gilroy-bold text-xl text-black desktop:text-[16px] max-md:text-sm">
            <Image
              className="h-7.75 w-6.5 desktop:h-[23.7px] desktop:w-5 max-md:h-4.25 max-md:w-3.5"
              src={`/assets/svg/${icon}`}
              alt=""
            />
            Cam
            <span className="inline-block text-[#4E2FD2]">Unlimited</span>
          </span>

          <span className="flex flex-col items-end leading-4 gap-0 font-gilroy-regular text-base desktop:text-sm desktop:flex-col desktop:items-end desktop:leading-4 desktop:gap-0  max-md:text-xs lg:flex-row lg:items-center lg:gap-1.25">
            <s className="font-normal text-[#6f7882] text-sm desktop:text-sm max-md:text-xs">
              {oldPrice}
            </s>{' '}
            <strong className="font-semibold tabular-nums text-[#4e2fd2] text-sm desktop:text-sm max-md:text-xs">
              {price}
            </strong>
          </span>
        </div>
      </div>

      {children}
    </>
  );
};

export default PlanAndShipping;
