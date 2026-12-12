import Image from '@/components/ui/Image';
import type { PlanSummary } from '@/types';

type PlanAndShippingProps = {
  plan: PlanSummary;
  children: React.ReactNode;
};

const PlanAndShipping = ({ plan, children }: PlanAndShippingProps) => {
  const { name, icon, oldPrice, price } = plan || {};

  return (
    <>
      <div className="flex flex-col gap-2 border-t border-[#ced6de] pt-3.75">
        <p className="text-xs leading-4 tracking-[0.36px] text-[#a8b2bd] uppercase">Plan</p>
        <div className="flex items-center justify-between gap-4">
          <span className="flex items-center gap-1.25 font-gilroy-semibold text-xl text-black desktop:text-sm max-md:text-sm">
            <Image
              className="h-7.75 w-6.5 desktop:h-5 desktop:w-4.25 max-md:h-4.25 max-md:w-3.5"
              src={`/assets/svg/${icon}`}
              alt=""
            />
            {name}
          </span>

          <span className="flex items-center gap-1.25 font-gilroy-regular text-base desktop:text-sm max-md:text-xs">
            <s className="font-normal text-[#6f7882]">{oldPrice}</s>{' '}
            <strong className="font-semibold tabular-nums text-[#4e2fd2]">{price}</strong>
          </span>
        </div>
      </div>

      {children}
    </>
  );
};

export default PlanAndShipping;
