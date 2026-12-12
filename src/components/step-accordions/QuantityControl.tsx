import Button from '@/components/ui/Button';

type QuantityControlProps = {
  value: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
};

const QuantityControl = ({ value, onChange, disabled = false }: QuantityControlProps) => (
  <fieldset
    className="m-0 flex w-18 shrink-0 items-center justify-between gap-1 border-0 p-0 font-gilroy-medium text-sm text-[#0b0d10] desktop:w-20 desktop:gap-[10px] desktop:text-base"
    aria-label={`Quantity ${value}`}
  >
    <Button
      variant="stepper"
      type="button"
      disabled={disabled || value === 0}
      onClick={() => onChange?.(Math.max(0, value - 1))}
      aria-label="Decrease quantity"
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
    >
      +
    </Button>
  </fieldset>
);

export default QuantityControl;
