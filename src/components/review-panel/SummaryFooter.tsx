import { toast } from 'sonner';

import { useBundleBuilder } from '@/components/context/BundleBuilderContext';
import Button from '@/components/ui/Button';
import Image from '@/components/ui/Image';
import bundleData from '@/data/security-system-bundle.json';
import { formatPrice, getSelectedCameraCount } from '@/helpers';
import { getCameraTotal, getSensorCompareTotal, getSensorTotal } from '@/helpers/priceCalculation';
import saveBundleConfiguration from '@/helpers/saveBundleConfiguration';

const SummaryFooter = () => {
  const { cameras, sensors, accessory, expandedStep } = useBundleBuilder();

  const accessoryTotal = accessory.unitPrice * accessory.quantity;
  const accessoryCompareTotal = accessory.oldUnitPrice * accessory.quantity;

  const currentTotal =
    getCameraTotal(cameras) + getSensorTotal(sensors) + accessoryTotal + bundleData.plan.unitPrice;

  const compareAtTotal =
    getCameraTotal(cameras, true) +
    getSensorCompareTotal(sensors) +
    accessoryCompareTotal +
    bundleData.plan.oldUnitPrice;

  const savings = compareAtTotal - currentTotal;

  const handleCheckout = () => {
    if (getSelectedCameraCount(cameras) === 0) {
      toast.error('Please select at least one camera before checkout.');
      return;
    }

    toast.warning('Checkout is an upcoming feature.', { duration: 10000 });
  };

  const handleSave = () => saveBundleConfiguration(cameras, sensors, accessory, expandedStep);

  return (
    <aside className="flex flex-col gap-2 desktop:grid desktop:grid-cols-[92px_1fr] desktop:items-center desktop:gap-x-4 desktop:gap-y-1 desktop:px-5 desktop:pt-2 md:max-desktop:min-w-0 max-md:grid max-md:grid-cols-[78px_1fr] max-md:items-center max-md:gap-x-4 max-md:gap-y-1 max-md:px-5 max-md:pt-2">
      <div className="grid grid-cols-[131px_minmax(0,1fr)] items-center gap-6.25 md:max-desktop:grid-cols-[72px_minmax(0,1fr)] md:max-desktop:gap-3 desktop:col-start-1 desktop:row-start-1 desktop:block max-md:col-start-1 max-md:row-start-1 max-md:block">
        <Image
          className="h-32.75 w-32.75 object-contain md:max-desktop:h-18 md:max-desktop:w-18 desktop:h-19.5 desktop:w-19.5 max-md:h-19.5 max-md:w-19.5"
          src="/assets/images/satisfaction-guarantee-badge.png"
          alt="100% Wyze satisfaction guarantee"
        />
        <div className="desktop:hidden max-md:hidden">
          <h3 className="mb-4.5 font-gilroy-semibold text-lg leading-[1.1] tracking-[0.6px] text-[#1f1f1f] md:max-desktop:mb-2 md:max-desktop:text-sm">
            30-day hassle-free returns
          </h3>
          <p className="font-gilroy-medium text-lg leading-[1.1] tracking-[0.6px] text-[#1f1f1f] md:max-desktop:text-sm">
            If you’re not totally in love with the product, we will refund you 100%.
          </p>
        </div>
      </div>

      {/* Total */}
      <div className="flex items-center justify-between gap-4 md:max-desktop:flex-wrap md:max-desktop:justify-end desktop:col-start-2 desktop:row-start-1 desktop:flex-col desktop:items-end desktop:gap-2 desktop:pt-3 max-md:col-start-2 max-md:row-start-1 max-md:flex-col max-md:items-end max-md:gap-2 max-md:pt-2">
        <span className="whitespace-nowrap rounded-[3px] bg-[#4e2fd2] p-2 text-base tracking-[-0.8px] text-white desktop:px-2 desktop:py-1.25 desktop:text-xs desktop:tracking-[-0.6px] max-md:px-2 max-md:py-1.25 max-md:text-xs max-md:tracking-[-0.6px]">
          as low as $19.19/mo
        </span>
        <div className="flex items-baseline gap-2 whitespace-nowrap md:max-desktop:ml-auto">
          <s className="font-gilroy-medium text-[22px] text-[#6f7882] desktop:text-lg max-md:text-lg">
            {formatPrice(compareAtTotal)}
          </s>
          <strong className="font-gilroy-bold text-[28px] text-[#4e2fd2] desktop:text-2xl max-md:text-2xl">
            {formatPrice(currentTotal)}
          </strong>
        </div>
      </div>

      <p className="col-span-full pt-2.5 text-center text-sm font-semibold text-[#0aa288] desktop:pt-1.5 desktop:text-xs max-md:pt-1.5 max-md:text-xs">
        {`Congrats! You’re saving ${formatPrice(savings)} on your security bundle!`}
      </p>

      <Button variant="checkout" type="button" onClick={handleCheckout}>
        Checkout
      </Button>
      <Button
        variant="text"
        type="button"
        className="max-md:text-xs desktop:text-sm"
        onClick={handleSave}
      >
        Save my system for later
      </Button>
    </aside>
  );
};

export default SummaryFooter;
