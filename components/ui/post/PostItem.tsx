"use client";

import { Button } from "../button";
import {
  CornerDownRight,
  Ellipsis,
  Heart,
  MessageCircle,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Textarea } from "../textarea";
import Image from "next/image";
import PostDropdownMenu from "./PostDropdownMenu";
export default function PostItem() {
  const [isCommenting, setIsCommenting] = useState(false);

  return (
    <div className="bg-pink-50 border shadow-md hover:-translate-y-1 transition-all  flex flex-col gap-4  duration-150 rounded-xl   border-black/20 p-6 relative">
      <div className="absolute top-2 right-2">
        <Button
          size={"icon-sm"}
          variant={"ghost"}
          className="hover:bg-pink-100/50"
        >
          <X />
        </Button>
      </div>
      <div className="flex justify-center bg-pink-100/50 rounded-md">
        <div className="relative w-[500px] h-[400px]">
          <Image
            src={"/Designer (1).jpeg"}
            fill
            alt="meow"
            className="object-contain"
          />
        </div>
      </div>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium
        architecto dolor aperiam voluptatem? Nihil, alias iste mollitia
        architecto tenetur totam commodi, sequi ad repudiandae cumque
        dignissimos earum quis culpa impedit!
      </p>
      <div className="flex gap-1 items-center">
        <Button size={"icon-sm"} variant={"ghost"}>
          <Heart />
        </Button>

        <Button
          size={"icon-sm"}
          variant={"ghost"}
          onClick={() => setIsCommenting((prev) => !prev)}
        >
          <MessageCircle />
        </Button>

        <Button size={"icon-sm"} variant={"ghost"}>
          <CornerDownRight />
        </Button>

        <PostDropdownMenu />
      </div>
      <AnimatePresence mode="wait">
        {isCommenting && (
          <motion.div
            className="gap-2 mt-4 flex flex-col w-full overflow-hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Textarea className="border-b-black shadow-sm focus:outline-0! focus:ring-0! focus" />
            <div className="flex justify-end">
              <Button size="sm">Comment</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
