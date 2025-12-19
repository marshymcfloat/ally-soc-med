"use client";

import { authLoginSchema, AuthLoginTypes } from "@/lib/schemas/auth";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../form";
import { Input } from "../input";
import { Button } from "../button";
import { Separator } from "../separator";
import { useMutation } from "@tanstack/react-query";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { Spinner } from "../spinner";
export default function AuthLoginForm({
  setIsOpen,
  setContent,
}: {
  setContent: (content: "login" | "register") => void;
  setIsOpen: (isOpen: boolean) => void;
}) {
  const form = useForm<AuthLoginTypes>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(authLoginSchema),
  });

  const formInputs = Object.keys(form.getValues()) as (keyof AuthLoginTypes)[];

  const { mutate: mutateSignIn, isPending: signInPending } = useMutation({
    mutationFn: async (types: AuthLoginTypes) => {
      const result = await signIn("credentials", {
        email: types.email,
        password: types.password,
        redirect: false,
      });
      if (result?.error) {
        throw new Error("Invalid email or password");
      }
      return result;
    },

    onSuccess: () => {
      toast.success("Logged in successfully");
      setIsOpen(false);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  async function handleSigningIn(values: AuthLoginTypes) {
    mutateSignIn(values);
  }

  return (
    <Form {...form}>
      <form
        action=""
        onSubmit={form.handleSubmit(handleSigningIn)}
        className="space-y-4"
      >
        {formInputs.map((input) => (
          <FormField
            key={input}
            control={form.control}
            name={input}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="capitalize">{input}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    className=" "
                    type={input === "password" ? "password" : "email"}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}
        <Button type="submit" className="w-full mt-8" disabled={signInPending}>
          {signInPending && <Spinner className="size-4 animate-spin" />}
          Login
        </Button>
      </form>

      <div className="flex items-center gap-4 my-4">
        <Separator className="flex-1 " />
        <span className="uppercase font-sans">OR</span>
        <Separator className="flex-1 " />
      </div>
      <Button
        variant={"ghost"}
        className="w-full"
        onClick={() => setContent("register")}
        disabled={signInPending}
      >
        Create an account?
      </Button>
    </Form>
  );
}
