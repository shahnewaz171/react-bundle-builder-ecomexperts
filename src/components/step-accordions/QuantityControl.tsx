import Button from '@/components/ui/Button';
import cn from '@/utils/cn';

type contextType = 'default' | 'review-panel';

type QuantityControlProps = {
  value: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  context?: contextType;
};

const getButtonClassNames = (context: contextType, disabled: boolean) => {
  switch (context) {
    case 'default':
      return disabled ? 'bg-white border-[#E6EBF0] border-2 radius-[4px]' : '';

    case 'review-panel':
      return disabled
        ? 'bg-[#F1F1F2] border-[#CED6DE] border-1 radius-[4px]'
        : 'bg-white radius-[4px]';

    default:
      return '';
  }
};

const QuantityControl = ({
  value,
  onChange,
  disabled = false,
  context = 'default'
}: QuantityControlProps) => {
  const isDecrementDisabled = disabled || value <= 0;

  return (
    <fieldset
      className="m-0 flex w-18 shrink-0 items-center justify-between gap-1 border-0 p-0 font-gilroy-medium text-sm text-[#0b0d10] desktop:w-20 desktop:gap-2.5 desktop:text-base"
      aria-label={`Quantity ${value}`}
    >
      <Button
        variant="stepper"
        type="button"
        disabled={isDecrementDisabled}
        onClick={() => onChange?.(Math.max(0, value - 1))}
        aria-label="Decrease quantity"
        className={cn('leading-0', getButtonClassNames(context, isDecrementDisabled))}
      >
        −
      </Button>

      <span className="w-6 shrink-0 text-center tabular-nums desktop:w-5">{value}</span>

      <Button
        variant="stepper"
        type="button"
        disabled={disabled}
        onClick={() => onChange?.(value + 1)}
        aria-label="Increase quantity"
        className={cn('leading-0', getButtonClassNames(context, disabled))}
      >
        +
      </Button>
    </fieldset>
  );
};

export default QuantityControl;
