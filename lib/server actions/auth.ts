"use server";

import { prisma } from "@/prisma/client";
import {
  authLoginSchema,
  AuthLoginTypes,
  authRegisterSchema,
  AuthRegisterTypes,
} from "../schemas/auth";
import { capitalizeString } from "../utils";
import bcrypt from "bcryptjs";
import { signIn } from "next-auth/react";

export async function authLogin(types: AuthLoginTypes) {
  try {
    const validatedResult = authLoginSchema.safeParse(types);

    if (!validatedResult.success) {
      return {
        success: false,
        error: validatedResult.error.message || "Validation failed",
      };
    }

    const { email, password } = validatedResult.data;
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (!result?.ok) {
      return { success: false, error: result?.error || "Invalid credentials" };
    }

    return { success: true, message: "Logged in successfully" };
  } catch (err) {
    console.error(err);
    return { success: false, error: "Internal server error" };
  }
}

export async function authRegister(types: AuthRegisterTypes) {
  try {
    const validatedResult = authRegisterSchema.safeParse(types);

    if (!validatedResult.success) {
      return {
        success: false,
        error: validatedResult.error.message || "Validation failed",
      };
    }

    const { email, password, name, username } = validatedResult.data;

    const existingUser = await prisma.user.findUnique({ where: { email } });

    const existingUsername = await prisma.user.findUnique({
      where: { username },
    });

    if (existingUser) {
      return { success: false, error: "User already exists" };
    }

    if (existingUsername) {
      return { success: false, error: "Username already exists" };
    }

    const capitalizedName = capitalizeString(name || "");
    const hashed_password = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        email,
        hashed_password,
        name: capitalizedName,
        username,
      },
    });

    const { hashed_password: _, ...userWithoutPassword } = newUser;

    return {
      success: true,
      user: userWithoutPassword,
      message: "User created successfully",
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: "Internal server error",
    };
  }
}
