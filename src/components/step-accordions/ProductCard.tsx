import { useBundleBuilder } from '@/components/context/BundleBuilderContext';
import QuantityControl from '@/components/step-accordions/QuantityControl';
import Button from '@/components/ui/Button';
import Image from '@/components/ui/Image';
import type { Product } from '@/types';
import cn from '@/utils/cn';

type ProductCardProps = {
  camera: Product;
  cameraIndex: number;
  isLast?: boolean;
};

const ProductCard = ({ camera, cameraIndex, isLast = false }: ProductCardProps) => {
  const { updateCameraQuantity, selectVariant } = useBundleBuilder();
  const {
    quantity,
    variants,
    selectedVariant,
    name,
    description,
    image,
    save,
    oldPrice,
    price,
    disabled
  } = camera;

  const activeVariant = variants?.find((variant) => variant.label === selectedVariant);
  const activeQuantity = activeVariant?.quantity ?? quantity ?? 0;

  const isSelected =
    activeQuantity > 0 || (variants?.some((variant) => variant.quantity > 0) ?? false);

  return (
    <article
      className={cn(
        'flex min-w-0 flex-col gap-px overflow-hidden rounded-[10px] border-2 bg-white p-2.75 desktop:grid desktop:grid-cols-[101px_minmax(0,1fr)] desktop:grid-rows-[1fr_auto] desktop:gap-x-px desktop:gap-y-2',
        isSelected ? 'border-[rgba(78,47,210,0.7)]' : 'border-transparent',
        isLast && 'desktop:col-span-full desktop:mx-auto desktop:w-[calc((100%-15px)/2)]'
      )}
    >
      <div className="relative flex h-33 shrink-0 items-center justify-center overflow-hidden rounded-[5px] bg-white desktop:row-span-2 desktop:h-34.25 desktop:w-25.25">
        <Image
          className="h-full w-full object-contain"
          src={`/assets/images/${image}`}
          alt={name}
        />
        {save && (
          <span className="absolute left-0 top-0 rounded-[10px] bg-[#4e2fd2] px-1.5 py-0.5 text-[12px] font-semibold leading-normal text-white">
            {save}
          </span>
        )}
      </div>
      <div className="desktop:ml-4 flex flex-1 flex-col gap-2 desktop:col-start-2">
        <h3 className="font-gilroy-semibold text-[18px] leading-[1.05] tracking-[0.3px] text-[#1f1f1f] desktop:leading-none desktop:tracking-[0.6px] desktop:text-base max-md:text-[16px]">
          {name}
        </h3>
        {description && (
          <p className="font-gilroy-medium text-sm leading-[1.3] tracking-[0.3px] text-[rgba(31,31,31,0.75)] desktop:tracking-[0.6px] desktop:text-xs max-md:text-xs">
            {description}
            <a className="ml-1 text-[#0000ee] underline" href="#summary">
              Learn More
            </a>
          </p>
        )}

        {variants && (
          <fieldset
            className="m-0 flex min-w-0 flex-wrap gap-1.5 border-0 p-0"
            aria-label="Available colors"
          >
            {variants.map((variant) => (
              <Button
                variant="option"
                selected={variant.label === selectedVariant}
                type="button"
                key={variant.label}
                aria-pressed={variant.label === selectedVariant}
                onClick={() => selectVariant(cameraIndex, variant.label)}
              >
                <Image
                  className="h-6 w-6 object-contain p-0.5"
                  src={`/assets/images/${variant.image}`}
                  alt=""
                />
                {variant.label}
              </Button>
            ))}
          </fieldset>
        )}
      </div>

      {/* Quantity and Price */}
      <div className="pt-4 desktop:ml-4 desktop:pt-0 flex items-center justify-between gap-1.25 desktop:col-start-2">
        <QuantityControl
          value={activeQuantity}
          onChange={(nextQuantity) => updateCameraQuantity(cameraIndex, nextQuantity)}
          disabled={disabled}
        />

        <div className="flex items-center justify-end gap-0.75 whitespace-nowrap font-gilroy-regular text-xs text-[#575757] desktop:flex-col desktop:items-end desktop:gap-0.75 desktop:text-base desktop:leading-none desktop:tracking-[0.6px]">
          {oldPrice && <s className="text-[#d8392b]">{oldPrice}</s>}
          <span>{price}</span>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
