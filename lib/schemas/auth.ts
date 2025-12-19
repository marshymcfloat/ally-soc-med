import { z } from "zod";
export const authLoginSchema = z.object({
  email: z
    .string()
    .email()
    .min(1, { message: "Email is required" })
    .max(100, { message: "Email must be less than 100 characters" }),
  password: z
    .string()
    .min(1, { message: "Password is required" })
    .max(100, { message: "Password must be less than 100 characters" }),
});

export const authRegisterSchema = z
  .object({
    email: z
      .string()
      .email()
      .min(1, { message: "Email is required" })
      .max(100, { message: "Email must be less than 100 characters" }),
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters" })
      .max(25, { message: "Password must be less than 25 characters" })
      .regex(/[a-z]/, {
        message: "Password must contain at least one lowercase letter",
      })
      .regex(/[A-Z]/, {
        message: "Password must contain at least one uppercase letter",
      })
      .regex(/[0-9]/, { message: "Password must contain at least one number" })
      .regex(/[!a-zA-Z0-9]/, {
        message: "Password must contain at least one special character",
      }),
    confirmPassword: z.string(),
    username: z
      .string()
      .min(6, { message: "Username must be at least 6 characters" })
      .max(25, { message: "Username must be less than 25 characters" }),
    name: z
      .string()
      .max(100, { message: "Name must be less than 100 characters" })
      .optional(),
  })
  .refine((input) => input.confirmPassword === input.password, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type AuthRegisterTypes = z.infer<typeof authRegisterSchema>;
export type AuthLoginTypes = z.infer<typeof authLoginSchema>;
