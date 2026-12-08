import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1, "Product name is required."),
  description: z.string(),
  category: z.string().min(1, "Category is required."),
  price: z.number().min(0, "Price cannot be negative."),
  stock: z.number().int().min(0, "Stock cannot be negative."),
  size: z.string(),
  release_date: z.string(),
  image_url: z.string(),
});
