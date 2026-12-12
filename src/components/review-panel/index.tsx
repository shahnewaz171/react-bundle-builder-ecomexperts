import { useRef } from 'react';

import { useBundleBuilder } from '@/components/context/BundleBuilderContext';
import Category from '@/components/review-panel/Category';
import PlanAndShipping from '@/components/review-panel/PlanAndShipping';
import SummaryFooter from '@/components/review-panel/SummaryFooter';
import bundleData from '@/data/security-system-bundle.json';
import { formatPrice } from '@/helpers';
import prepareCamera from '@/helpers/prepareCamera';
import prepareSensor from '@/helpers/prepareSensor';
import type { SummaryLine } from '@/types';

const ReviewPanel = () => {
  const shipping = useRef<SummaryLine>({
    key: 'shipping',
    image: bundleData.shipping.image,
    name: bundleData.shipping.name,
    oldPrice: bundleData.shipping.oldPrice,
    price: bundleData.shipping.price
  });

  // Get bundle selection and update functions from the context
  const {
    cameras,
    sensors,
    accessory,
    updateCameraQuantity,
    updateSensorQuantity,
    updateAccessoryQuantity
  } = useBundleBuilder();

  const cameraItems = prepareCamera(cameras, updateCameraQuantity);
  const sensorItems = prepareSensor(sensors, updateSensorQuantity);

  const accessoryItem: SummaryLine = {
    key: accessory.id,
    image: accessory.image,
    name: accessory.name,
    quantity: accessory.quantity,
    price: formatPrice(accessory.unitPrice * accessory.quantity),
    onQuantity: updateAccessoryQuantity
  };

  return (
    <section
      className="mt-16 grid grid-cols-[minmax(0,552px)_minmax(360px,486px)] justify-center gap-13 rounded-[10px] bg-[#edf4ff] px-5 pt-8.75 pb-7.75 md:max-desktop:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:max-desktop:gap-6 desktop:mt-0 desktop:flex desktop:flex-col desktop:gap-1.25 desktop:pr-2.25 desktop:pt-3.75 desktop:pb-7.75 desktop:pl-0 max-md:mt-3.75 max-md:flex max-md:flex-col max-md:gap-1.25 max-md:rounded-none max-md:px-0 max-md:pt-3.75 max-md:pb-7.75"
      id="summary"
    >
      <p className="col-span-full px-3.75 text-xs font-medium leading-none tracking-[1.6px] text-[#484848] uppercase desktop:px-3.75 md:max-desktop:hidden max-md:text-[10px]">
        Review
      </p>
      <div className="flex min-w-0 flex-col gap-2.5 px-5 pt-3.75 md:max-desktop:w-full desktop:gap-2.5 desktop:px-5 desktop:pt-3.75 max-md:gap-2.5 max-md:px-5 max-md:pt-3.75">
        <header>
          <h2 className="font-gilroy-semibold text-[28px] leading-none tracking-[0.6px] text-[#1f1f1f] desktop:text-[22px] max-md:text-[22px]">
            Your security system
          </h2>
          <p className="mt-1.25 text-base leading-[1.3] tracking-[0.3px] text-[rgba(31,31,31,0.75)] desktop:text-sm max-md:text-xs max-md:tracking-[0.6px]">
            Review your personalized protection system designed to keep what matters most safe.
          </p>
        </header>

        {/* Categories */}
        {cameraItems?.length > 0 && <Category label="Cameras" items={cameraItems} />}
        <Category label="Sensors" items={sensorItems} />
        <Category label="Accessories" items={[accessoryItem]} />

        <PlanAndShipping plan={bundleData.plan}>
          <Category items={[shipping.current]} />
        </PlanAndShipping>
      </div>

      <SummaryFooter />
    </section>
  );
};

export default ReviewPanel;
