"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog";
import { Button } from "../button";
import AuthLoginForm from "./AuthLoginForm";
import AuthRegisterForm from "./AuthRegisterForm";
import { AnimatePresence, motion } from "motion/react";

export default function AuthClient() {
  const [content, setContent] = useState<"login" | "register">("login");

  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    setContent("login");
  }, []);
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button size={"sm"} className="w-full">
          Get started
        </Button>
      </DialogTrigger>
      <DialogContent className="md:max-w-[50vw]! overflow-hidden  p-10">
        <AnimatePresence mode="wait">
          <motion.div layout>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center justify-center bg-linear-to-br from-pink-100 to-pink-300 rounded-md">
                <h1 className="font-sans text-6xl font-bold text-white ">
                  Ally
                </h1>
              </div>
              <div className="">
                <DialogHeader className="mb-8">
                  <DialogTitle className="text-end  font-sans">
                    {content === "login" ? "Login" : "Register"}
                  </DialogTitle>
                  <DialogDescription className="text-end">
                    Add Ally in your life
                  </DialogDescription>
                </DialogHeader>
                <AnimatePresence>
                  {content === "login" ? (
                    <motion.div
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      exit={{ opacity: 0, x: -100 }}
                    >
                      <AuthLoginForm
                        setIsOpen={setIsOpen}
                        setContent={setContent}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, x: -100 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      exit={{ opacity: 0, x: 100 }}
                    >
                      <AuthRegisterForm setContent={setContent} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
