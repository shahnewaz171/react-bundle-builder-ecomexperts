import { formatPrice } from '@/helpers';
import type { Product, SummaryLine } from '@/types';

type SensorQuantityChange = (sensorIndex: number, quantity: number) => void;

const prepareSensor = (sensors: Product[], onQuantityChange: SensorQuantityChange): SummaryLine[] =>
  sensors.map(
    (
      { id, image, name, unitPrice, oldUnitPrice, quantity: sensorQuantity, disabled },
      sensorIndex
    ) => {
      const quantity = sensorQuantity ?? 0;

      return {
        key: id,
        image,
        name,
        quantity,
        oldPrice: oldUnitPrice ? formatPrice(oldUnitPrice * quantity) : undefined,
        price: unitPrice === 0 ? 'FREE' : formatPrice((unitPrice ?? 0) * quantity),
        disabled,
        onQuantity: disabled
          ? undefined
          : (nextQuantity: number) => onQuantityChange(sensorIndex, nextQuantity)
      };
    }
  );

export default prepareSensor;
