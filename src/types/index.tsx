type StoredItem = {
  id: string;
  quantity: number;
};

export type StoredCategory = {
  id: string;
  products: StoredItem[];
};

export type SavedConfiguration = {
  cameras: Product[];
  sensors: Product[];
  accessory: Accessory;
  expandedStep: number | null;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  description?: string;
  image: string;
  oldPrice?: string;
  price?: string;
  save?: string;
  quantity?: number;
  selectedVariant?: string;
  variants?: { id: string; label: string; quantity: number; image?: string }[];
  disabled?: boolean;
  unitPrice?: number;
  oldUnitPrice?: number | null;
};

export type Accessory = {
  id: string;
  categoryId: string;
  name: string;
  image: string;
  quantity: number;
  unitPrice: number;
  oldUnitPrice: number;
};

export type SummaryLine = {
  key: string;
  image: string;
  name: string;
  quantity?: number;
  oldPrice?: string;
  price: string;
  disabled?: boolean;
  onQuantity?: (value: number) => void;
};

export type PlanSummary = {
  name: string;
  icon: string;
  oldPrice: string;
  price: string;
};
