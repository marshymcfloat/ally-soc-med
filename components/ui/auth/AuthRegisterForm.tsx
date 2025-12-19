"use client";

import React from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../form";
import { useForm } from "react-hook-form";
import { authRegisterSchema, AuthRegisterTypes } from "@/lib/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "../input";
import { Button } from "../button";
import { useMutation } from "@tanstack/react-query";
import { authRegister } from "@/lib/server actions/auth";
import { toast } from "sonner";
import { Spinner } from "../spinner";

export default function AuthRegisterForm({
  setContent,
}: {
  setContent: (content: "login" | "register") => void;
}) {
  const form = useForm<AuthRegisterTypes>({
    resolver: zodResolver(authRegisterSchema),
    defaultValues: {
      email: "",
      username: "",
      name: "",
      password: "",
      confirmPassword: "",
    },
  });

  const formInputs = Object.keys(
    form.getValues()
  ) as (keyof AuthRegisterTypes)[];

  const { mutate: register, isPending: registerPending } = useMutation({
    mutationFn: authRegister,
    onSuccess: (data) => {
      if (!data.success) {
        toast.error(data.error);
        return;
      }

      toast.success(data.message);
      setContent("login");
    },
  });

  function onSubmit(values: AuthRegisterTypes) {
    register(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        {formInputs.map((input) => (
          <FormField
            control={form.control}
            name={input}
            key={input}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="capitalize">
                  {input === "confirmPassword" ? "Confirm Password" : input}
                </FormLabel>
                <FormControl>
                  <Input
                    type={
                      input === "name" || input === "username"
                        ? "text"
                        : input === "email"
                        ? "email"
                        : "password"
                    }
                    {...field}
                    className=" "
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}
        <div className="flex justify-end">
          <div className="flex gap-4">
            <Button
              type="button"
              variant={"ghost"}
              onClick={() => setContent("login")}
            >
              Back
            </Button>
            <Button type="submit" disabled={registerPending}>
              {registerPending && <Spinner className="size-4 animate-spin" />}
              {registerPending ? "Registering..." : "Register"}
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
}
