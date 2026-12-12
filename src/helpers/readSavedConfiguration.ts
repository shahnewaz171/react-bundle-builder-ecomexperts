import bundleData from '@/data/security-system-bundle.json';
import {
  initialAccessory,
  initialCameras,
  initialSensors,
  productIdsByCategory,
  STORAGE_KEY
} from '@/helpers';
import type { SavedConfiguration } from '@/types';
import { savedBundleSchema } from '@/utils/validation';

type ParsedSavedConfiguration = ReturnType<typeof savedBundleSchema.parse>;
type SavedQuantities = Map<string, Map<string, number>>;

const parseSavedConfiguration = (stored: string): ParsedSavedConfiguration => {
  const result = savedBundleSchema.safeParse(JSON.parse(stored));
  if (result.success) return result.data;

  const details = result.error.issues
    .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
    .join('; ');
  throw new Error(`Saved bundle configuration is invalid: ${details}`);
};

const getSelectedVariantLabels = (parsed: ParsedSavedConfiguration) => {
  const selectedVariantLabels = new Map<string, string>();

  for (const selection of parsed.selectedVariants ?? []) {
    const camera = initialCameras.find((item) => item.id === selection.productId);
    const variant = camera?.variants?.find((item) => item.id === selection.variantId);
    if (!camera || !variant || selectedVariantLabels.has(camera.id)) {
      throw new Error(
        `Saved variant selection for camera "${selection.productId}" is invalid or duplicated.`
      );
    }
    selectedVariantLabels.set(camera.id, variant.label);
  }

  if (parsed.selectedVariants) {
    for (const camera of initialCameras) {
      if (camera.variants && !selectedVariantLabels.has(camera.id)) {
        throw new Error(`Saved variant selection for camera "${camera.id}" is missing.`);
      }
    }
  }

  return selectedVariantLabels;
};

const getSavedQuantities = (parsed: ParsedSavedConfiguration): SavedQuantities => {
  const savedQuantities: SavedQuantities = new Map();
  const cameraCategoryId = initialCameras[0].categoryId;

  for (const category of parsed.categories) {
    const allowedProductIds = productIdsByCategory.get(category.id);
    if (!allowedProductIds || savedQuantities.has(category.id)) {
      throw new Error(`Saved category "${category.id}" is unknown or duplicated.`);
    }

    const quantities = new Map<string, number>();
    for (const product of category.products) {
      if (!allowedProductIds.has(product.id) || quantities.has(product.id)) {
        throw new Error(
          `Saved product "${product.id}" is unknown or duplicated in "${category.id}".`
        );
      }
      if (category.id === cameraCategoryId && product.quantity === 0) {
        throw new Error(`Zero-quantity camera "${product.id}" must not be saved.`);
      }
      quantities.set(product.id, product.quantity);
    }
    savedQuantities.set(category.id, quantities);
  }

  for (const [categoryId, productIds] of productIdsByCategory) {
    const quantities = savedQuantities.get(categoryId);
    if (!quantities) {
      throw new Error(`Saved category "${categoryId}" is missing.`);
    }

    if (categoryId !== cameraCategoryId) {
      for (const productId of productIds) {
        if (!quantities.has(productId)) {
          throw new Error(`Saved product "${productId}" is missing from "${categoryId}".`);
        }
      }
    }
  }

  for (const sensor of initialSensors) {
    if (sensor.disabled) {
      const quantity = savedQuantities.get(sensor.categoryId)?.get(sensor.id);
      if (quantity !== sensor.quantity) {
        throw new Error(`Required sensor "${sensor.id}" cannot be changed.`);
      }
    }
  }

  const savedPlanQuantity = savedQuantities
    .get(bundleData.plan.categoryId)
    ?.get(bundleData.plan.id);
  if (savedPlanQuantity !== 1) {
    throw new Error('The saved plan selection is invalid.');
  }

  return savedQuantities;
};

const createSavedQuantityGetter =
  (savedQuantities: SavedQuantities) =>
  (categoryId: string, itemId: string, fallback: number, missingQuantity = fallback) => {
    const quantities = savedQuantities.get(categoryId);
    return quantities?.get(itemId) ?? (quantities ? missingQuantity : fallback);
  };

const restoreSavedConfiguration = (parsed: ParsedSavedConfiguration): SavedConfiguration => {
  const selectedVariantLabels = getSelectedVariantLabels(parsed);
  const savedQuantities = getSavedQuantities(parsed);
  const getSavedQuantity = createSavedQuantityGetter(savedQuantities);

  const cameras = initialCameras.map((camera) => {
    if (camera.variants) {
      const variants = camera.variants.map((variant) => ({
        ...variant,
        quantity: getSavedQuantity(camera.categoryId, variant.id, variant.quantity, 0)
      }));

      return {
        ...camera,
        variants,
        selectedVariant:
          selectedVariantLabels.get(camera.id) ??
          variants.find((variant) => variant.quantity > 0)?.label ??
          camera.selectedVariant
      };
    }

    return {
      ...camera,
      quantity: getSavedQuantity(camera.categoryId, camera.id, camera.quantity ?? 0, 0)
    };
  });

  const sensors = initialSensors.map((sensor) => ({
    ...sensor,
    quantity: getSavedQuantity(sensor.categoryId, sensor.id, sensor.quantity ?? 0)
  }));
  const accessoryQuantity = getSavedQuantity(
    initialAccessory.categoryId,
    initialAccessory.id,
    initialAccessory.quantity
  );

  return {
    cameras,
    sensors,
    accessory: { ...initialAccessory, quantity: accessoryQuantity },
    expandedStep: parsed.expandedStep
  };
};

const readSavedConfiguration = (): SavedConfiguration | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;

    return restoreSavedConfiguration(parseSavedConfiguration(stored));
  } catch (error) {
    console.error('Unable to restore saved bundle configuration.', error);
    return null;
  }
};

export default readSavedConfiguration;
