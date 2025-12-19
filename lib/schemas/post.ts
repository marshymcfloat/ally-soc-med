import { z } from "zod";

export const createPostSchemaClient = z.object({
  title: z
    .string()
    .max(500, { message: "Title must be less than 500 characters" })
    .optional(),
  content: z
    .string()
    .max(1000, { message: "Content must be less than 1000 characters" })
    .optional(),
  images: z.array(z.string()).optional(),
});

export const createPostSchemaServer = z.object({
  title: z
    .string()
    .max(500, { message: "Title must be less than 500 characters" })
    .optional(),
  content: z
    .string()
    .min(1, { message: "Content is required" })
    .max(1000, { message: "Content must be less than 1000 characters" })
    .optional(),
  images: z.array(z.string()).optional(),
  author_Id: z.string(),
});

export type CreatePostClientTypes = z.infer<typeof createPostSchemaClient>;
export type CreatePostServerTypes = z.infer<typeof createPostSchemaServer>;
