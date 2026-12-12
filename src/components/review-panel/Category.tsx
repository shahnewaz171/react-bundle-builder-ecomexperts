import ProductSummary from '@/components/review-panel/ProductSummary';
import type { SummaryLine } from '@/types';

type SummaryGroupProps = {
  label?: string;
  items: SummaryLine[];
};

const Category = ({ label, items }: SummaryGroupProps) => (
  <div className="flex flex-col gap-2 border-t border-[#ced6de] pt-3.75">
    {label && (
      <p className="text-xs leading-4 tracking-[0.36px] text-[#a8b2bd] uppercase">{label}</p>
    )}

    {items.map((item) => (
      <ProductSummary key={item.key} item={item} />
    ))}
  </div>
);

export default Category;
