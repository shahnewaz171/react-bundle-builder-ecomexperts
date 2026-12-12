import bundleData from '@/data/security-system-bundle.json';
import type { Accessory, Product } from '@/types';

export const initialCameras = bundleData.cameras as Product[];
export const initialSensors = bundleData.sensors as Product[];
export const initialAccessory = bundleData.accessory as Accessory;
export const STORAGE_KEY = 'bundle-builder-configuration';

export const getUnitPrice = (product: Product): number => product.unitPrice ?? 0;
export const getOldUnitPrice = (product: Product): number =>
  product.oldUnitPrice ?? getUnitPrice(product);

export const formatPrice = (value: number) => `$${value.toFixed(2)}`;

export const getSelectedCameraCount = (cameras: Product[]) =>
  cameras.filter((camera) =>
    camera.variants
      ? camera.variants.some((variant) => variant.quantity > 0)
      : (camera.quantity ?? 0) > 0
  ).length;

export const productIdsByCategory = new Map<string, Set<string>>([
  [
    initialCameras[0].categoryId,
    new Set(
      initialCameras.flatMap((camera) =>
        camera.variants ? camera.variants.map((variant) => variant.id) : [camera.id]
      )
    )
  ],
  [bundleData.plan.categoryId, new Set([bundleData.plan.id])],
  [initialSensors?.[0]?.categoryId, new Set(initialSensors.map((sensor) => sensor.id))],
  [initialAccessory.categoryId, new Set([initialAccessory.id])]
]);

export const getStepCount = (
  stepNumber: number,
  selectedCount: number,
  sensors: Product[],
  accessory: Accessory
) => {
  const selectedSensorCount = sensors.filter((sensor) => (sensor.quantity ?? 0) > 0).length;
  const selectedAccessoryCount = accessory.quantity > 0 ? 1 : 0;

  switch (stepNumber) {
    case 1:
      return selectedCount > 0 ? `${selectedCount} selected` : null;
    case 2:
      return '1 selected';
    case 3:
      return selectedSensorCount > 0 ? `${selectedSensorCount} selected` : null;
    case 4:
      return selectedAccessoryCount > 0 ? `${selectedAccessoryCount} selected` : null;
    default:
      return null;
  }
};
