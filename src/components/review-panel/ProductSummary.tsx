import QuantityControl from '@/components/step-accordions/QuantityControl';
import Image from '@/components/ui/Image';
import type { SummaryLine } from '@/types';

const ProductSummary = ({ item }: { item: SummaryLine }) => {
  const { quantity, onQuantity, disabled, oldPrice, price, name, image } = item || {};

  return (
    <div className="grid min-h-10.25 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-4 md:max-desktop:gap-2 max-md:grid-cols-[minmax(0,1fr)_72px_auto] max-md:gap-4 max-compact:gap-2">
      <div className="flex min-w-0 items-center gap-3 text-lg leading-4 desktop:gap-3 desktop:text-sm desktop:tracking-[0.07px] md:max-desktop:gap-2 md:max-desktop:text-sm max-md:text-xs max-md:tracking-[0.06px]">
        <span className="grid h-10.25 w-10.25 flex-none place-items-center overflow-hidden rounded-[5px] bg-white">
          <Image
            className="h-full w-full"
            src={`/assets/${image.endsWith('.svg') ? 'svg' : 'images'}/${image}`}
            alt={name || ''}
          />
        </span>
        <span className="min-w-0 wrap-anywhere">{name}</span>
      </div>

      {/* Quantity Control */}
      {quantity !== undefined && (
        <QuantityControl value={quantity} onChange={onQuantity} disabled={disabled} />
      )}

      {/* Price */}
      <div className="flex w-14 shrink-0 whitespace-nowrap font-gilroy-regular text-base gap-x-2.5 desktop:flex-col desktop:items-end desktop:gap-0 desktop:text-sm desktop:leading-4 md:max-desktop:flex-col md:max-desktop:items-end md:max-desktop:gap-0 md:max-desktop:text-[13px] md:max-desktop:leading-4 max-md:col-start-3 max-md:row-start-1 max-md:w-12 max-md:flex-col max-md:items-end max-md:gap-0 max-md:text-xs max-md:leading-4">
        {oldPrice && <s className="font-normal text-[#6f7882]">{oldPrice}</s>}
        <strong className="font-semibold tabular-nums text-[#4e2fd2]">{price}</strong>
      </div>
    </div>
  );
};

export default ProductSummary;
