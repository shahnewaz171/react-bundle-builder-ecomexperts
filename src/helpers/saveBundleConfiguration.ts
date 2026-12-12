import { toast } from 'sonner';

import bundleData from '@/data/security-system-bundle.json';
import { initialCameras, initialSensors, STORAGE_KEY } from '@/helpers';
import type { Accessory, Product, StoredCategory } from '@/types';

type StoredCameraItem = { id: string; quantity: number };

const getStoredCameraItems = (camera: Product): StoredCameraItem[] => {
  if (camera.variants) {
    return camera.variants
      .filter((variant) => variant.quantity > 0)
      .map(({ id, quantity: variantQuantity }) => ({ id, quantity: variantQuantity }));
  }

  const quantity = camera.quantity ?? 0;
  return quantity > 0 ? [{ id: camera.id, quantity }] : [];
};

const getSelectedVariants = (cameras: Product[]) =>
  cameras.flatMap((camera) => {
    if (!camera.variants) return [];

    const selectedVariant = camera.variants.find(
      (variant) => variant.label === camera.selectedVariant
    );
    if (!selectedVariant) {
      throw new Error(`Selected variant is invalid for camera "${camera.id}".`);
    }

    return [{ productId: camera.id, variantId: selectedVariant.id }];
  });

const createStoredCategories = (
  cameras: Product[],
  sensors: Product[],
  accessory: Accessory
): StoredCategory[] => [
  {
    id: initialCameras[0].categoryId,
    products: cameras.flatMap(getStoredCameraItems)
  },
  {
    id: bundleData.plan.categoryId,
    products: [{ id: bundleData.plan.id, quantity: 1 }]
  },
  {
    id: initialSensors[0].categoryId,
    products: sensors.map((sensor) => ({
      id: sensor.id,
      quantity: sensor.quantity ?? 0
    }))
  },
  {
    id: accessory.categoryId,
    products: [{ id: accessory.id, quantity: accessory.quantity }]
  }
];

const saveBundleConfiguration = (
  cameras: Product[],
  sensors: Product[],
  accessory: Accessory,
  expandedStep: number | null
) => {
  try {
    const categories = createStoredCategories(cameras, sensors, accessory);
    const selectedVariants = getSelectedVariants(cameras);
    const savedConfiguration = { expandedStep, selectedVariants, categories };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedConfiguration));
    toast.success('Your system has been saved.');
  } catch (error) {
    console.error('Unable to save bundle configuration.', error);
    toast.error('Unable to save your system. Please try again.');
  }
};

export default saveBundleConfiguration;
