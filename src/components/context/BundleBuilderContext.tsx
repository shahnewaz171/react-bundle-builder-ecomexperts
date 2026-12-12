import { createContext, type PropsWithChildren, useContext, useRef, useState } from 'react';

import { initialAccessory, initialCameras, initialSensors } from '@/helpers';
import readSavedConfiguration from '@/helpers/readSavedConfiguration';
import type { Accessory, Product } from '@/types';

type CameraQuantityChange = (cameraIndex: number, quantity: number, variantLabel?: string) => void;

type BundleBuilderContextValue = {
  cameras: Product[];
  sensors: Product[];
  accessory: Accessory;
  expandedStep: number | null;
  setExpandedStep: (step: number | null) => void;
  updateCameraQuantity: CameraQuantityChange;
  selectVariant: (cameraIndex: number, label: string) => void;
  updateSensorQuantity: (sensorIndex: number, quantity: number) => void;
  updateAccessoryQuantity: (quantity: number) => void;
};

const BundleBuilderContext = createContext<BundleBuilderContextValue | null>(null);

export const BundleBuilderProvider = ({ children }: PropsWithChildren) => {
  const restoredConfiguration = useRef(readSavedConfiguration()).current;
  const {
    cameras: restoredCameras,
    sensors: restoredSensors,
    accessory: restoredAccessory,
    expandedStep: restoredExpandedStep = null
  } = restoredConfiguration || {};

  const [bundleSelection, setBundleSelection] = useState({
    cameras: restoredCameras ?? initialCameras,
    sensors: restoredSensors ?? initialSensors,
    accessory: restoredAccessory ?? initialAccessory
  });
  const [expandedStep, setExpandedStepState] = useState<number | null>(
    restoredConfiguration ? restoredExpandedStep : 1
  );

  const { cameras, sensors, accessory } = bundleSelection;

  const setExpandedStep = (step: number | null) => setExpandedStepState(step);

  const selectVariant = (cameraIndex: number, label: string) => {
    setBundleSelection((current) => ({
      ...current,
      cameras: current.cameras.map((camera, index) =>
        index === cameraIndex ? { ...camera, selectedVariant: label } : camera
      )
    }));
  };

  const updateCameraQuantity: CameraQuantityChange = (cameraIndex, quantity, variantLabel) => {
    setBundleSelection((current) => ({
      ...current,
      cameras: current.cameras.map((camera, index) => {
        if (index !== cameraIndex) return camera;
        if (!camera.variants) return { ...camera, quantity };

        const targetVariant = variantLabel ?? camera.selectedVariant;
        return {
          ...camera,
          variants: camera.variants.map((variant) =>
            variant.label === targetVariant ? { ...variant, quantity } : variant
          )
        };
      })
    }));
  };

  const updateSensorQuantity = (sensorIndex: number, quantity: number) => {
    setBundleSelection((current) => ({
      ...current,
      sensors: current.sensors.map((sensor, index) =>
        index === sensorIndex ? { ...sensor, quantity } : sensor
      )
    }));
  };

  const updateAccessoryQuantity = (quantity: number) => {
    setBundleSelection((current) => ({
      ...current,
      accessory: { ...current.accessory, quantity }
    }));
  };

  const contextValue: BundleBuilderContextValue = {
    cameras,
    sensors,
    accessory,
    expandedStep,
    setExpandedStep,
    updateCameraQuantity,
    selectVariant,
    updateSensorQuantity,
    updateAccessoryQuantity
  };

  return (
    <BundleBuilderContext.Provider value={contextValue}>{children}</BundleBuilderContext.Provider>
  );
};

export const useBundleBuilder = () => {
  const context = useContext(BundleBuilderContext);

  if (!context) {
    throw new Error('useBundleBuilder must be used within a BundleBuilderProvider.');
  }
  return context;
};
