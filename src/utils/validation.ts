import { z } from 'zod';

export const savedBundleSchema = z
  .object({
    expandedStep: z.union([z.null(), z.number().int().min(1).max(4)]),
    selectedVariants: z
      .array(
        z
          .object({
            productId: z.string().min(1),
            variantId: z.string().min(1)
          })
          .strict()
      )
      .optional(),
    categories: z.array(
      z
        .object({
          id: z.string().min(1),
          products: z.array(
            z
              .object({
                id: z.string().min(1),
                quantity: z.number().int().min(0).max(Number.MAX_SAFE_INTEGER)
              })
              .strict()
          )
        })
        .strict()
    )
  })
  .strict();
