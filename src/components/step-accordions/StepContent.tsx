import { useBundleBuilder } from '@/components/context/BundleBuilderContext';
import ProductCard from '@/components/step-accordions/ProductCard';
import Button from '@/components/ui/Button';

type StepContentProps = {
  number: number;
  nextLabel?: string;
};

const StepContent = ({ number, nextLabel }: StepContentProps) => {
  const { cameras, setExpandedStep } = useBundleBuilder();

  return (
    <div className="mt-1.25 flex flex-col items-center gap-3.75 px-3.75 py-5 max-md:flex max-md:flex-col max-md:border-b">
      {number === 1 ? (
        <div className="grid w-full grid-cols-1 gap-3.75 md:grid-cols-3 lg:grid-cols-4 desktop:grid-cols-2">
          {cameras.map((camera, cameraIndex) => (
            <ProductCard
              key={camera.name}
              camera={camera}
              cameraIndex={cameraIndex}
              isLast={cameraIndex === cameras.length - 1}
            />
          ))}
        </div>
      ) : (
        <div
          className="w-full rounded-[7px] border border-[#f2c66d] bg-[#fff8e6] px-4 py-3 text-center"
          role="note"
        >
          <p className="font-gilroy-medium text-sm leading-5 text-[#775600] max-md:text-xs">
            You cannot add items at this step. The prefilled items are listed in the “Your Security
            System” review panel.
          </p>
        </div>
      )}

      {nextLabel && (
        <Button variant="next" type="button" onClick={() => setExpandedStep(number + 1)}>
          {nextLabel}
        </Button>
      )}
    </div>
  );
};

export default StepContent;
