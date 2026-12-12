import { getOldUnitPrice, getUnitPrice } from '@/helpers';
import type { Product } from '@/types';

export const getSensorTotal = (sensors: Product[]) =>
  sensors.reduce((total, { unitPrice, quantity }) => total + (unitPrice ?? 0) * (quantity ?? 0), 0);

export const getSensorCompareTotal = (sensors: Product[]) =>
  sensors.reduce((total, { oldUnitPrice, unitPrice, quantity }) => {
    const compareUnitPrice = oldUnitPrice ?? unitPrice ?? 0;
    return total + compareUnitPrice * (quantity ?? 0);
  }, 0);

export const getCameraTotal = (cameras: Product[], isCompare = false) =>
  cameras.reduce((total, camera) => {
    const unitPrice = isCompare ? getOldUnitPrice(camera) : getUnitPrice(camera);

    if (camera.variants) {
      return (
        total +
        camera.variants.reduce(
          (variantTotal, { quantity }) => variantTotal + quantity * unitPrice,
          0
        )
      );
    }
    return total + (camera.quantity ?? 0) * unitPrice;
  }, 0);
