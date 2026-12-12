import { formatPrice, getOldUnitPrice, getUnitPrice } from '@/helpers';
import type { Product, SummaryLine } from '@/types';

type CameraQuantityChange = (cameraIndex: number, quantity: number, variantLabel?: string) => void;

const prepareCamera = (cameras: Product[], onQuantityChange: CameraQuantityChange): SummaryLine[] =>
  cameras.flatMap((camera, cameraIndex) => {
    const {
      name,
      image,
      variants,
      oldPrice: compareAtPrice,
      quantity: cameraQuantity = 0
    } = camera;

    const createSummaryLine = (selectedQuantity: number, label?: string): SummaryLine => {
      const hasVariant = label !== undefined;

      return {
        key: hasVariant ? `${name}-${label}` : name,
        image,
        name: hasVariant ? `${name} — ${label}` : name,
        quantity: selectedQuantity,
        oldPrice: compareAtPrice
          ? formatPrice(getOldUnitPrice(camera) * selectedQuantity)
          : undefined,
        price: formatPrice(getUnitPrice(camera) * selectedQuantity),
        onQuantity: (nextQuantity: number) => onQuantityChange(cameraIndex, nextQuantity, label)
      };
    };

    if (variants) {
      return variants
        .filter(({ quantity }) => quantity > 0)
        .map(({ label, quantity }) => createSummaryLine(quantity, label));
    }

    return cameraQuantity > 0 ? [createSummaryLine(cameraQuantity)] : [];
  });

export default prepareCamera;
