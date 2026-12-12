import Step from '@/components/step-accordions/Step';
import stepAccordions from '@/data/stepAccordions';

const Steps = () => (
  <div className="flex flex-col gap-3.25 max-md:gap-0 max-md:p-0">
    {stepAccordions.map((step) => (
      <Step key={step.number} step={step} />
    ))}
  </div>
);

export default Steps;
