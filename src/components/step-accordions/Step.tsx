import { useBundleBuilder } from '@/components/context/BundleBuilderContext';
import StepContent from '@/components/step-accordions/StepContent';
import Button from '@/components/ui/Button';
import Image from '@/components/ui/Image';
import type stepAccordions from '@/data/stepAccordions';
import { getSelectedCameraCount, getStepCount } from '@/helpers';
import cn from '@/utils/cn';

type StepProps = {
  step: (typeof stepAccordions)[number];
};

const Step = ({ step }: StepProps) => {
  const { cameras, sensors, accessory, expandedStep, setExpandedStep } = useBundleBuilder();
  const { number, title, icon, nextLabel } = step;

  const isExpanded = expandedStep === number;
  const selectedCount = getSelectedCameraCount(cameras);
  const stepCount = getStepCount(number, selectedCount, sensors, accessory);

  return (
    <div
      className={cn(
        'flex flex-col gap-1.25 max-md:gap-1.25',
        isExpanded ? 'rounded-[10px] bg-[#edf4ff]' : 'bg-white'
      )}
    >
      <p className="px-3.75 pt-2.5 text-xs leading-none tracking-[1.6px] text-[#484848] uppercase desktop:text-[12px] max-md:text-[10px]">
        Step {number} of 4
      </p>

      {/* Accordion Button */}
      <Button
        variant="accordion"
        type="button"
        aria-expanded={isExpanded}
        onClick={() => setExpandedStep(isExpanded ? null : number)}
      >
        <span className="flex items-center gap-2">
          <Image
            className="h-7.5 w-7.5 object-contain desktop:h-6.5 desktop:w-6.5 max-md:h-5 max-md:w-5"
            src={`/assets/svg/${icon}`}
            alt=""
          />
          <strong className="font-gilroy-semibold text-[28px] leading-none desktop:text-[22px] max-md:text-lg">
            {title}
          </strong>
        </span>

        <span className="flex items-center gap-1">
          {stepCount && (
            <span className="inline-flex items-center gap-1 whitespace-nowrap text-sm text-[#4e2fd2]">
              {stepCount}
            </span>
          )}
          <Image
            className={cn('h-3 w-3', isExpanded && 'rotate-180')}
            src="/assets/svg/accordion-chevron-down.svg"
            alt=""
          />
        </span>
      </Button>

      {/* Step Content */}
      {isExpanded && <StepContent number={number} nextLabel={nextLabel} />}
    </div>
  );
};

export default Step;
