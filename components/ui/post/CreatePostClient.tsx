"use client";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupTextarea,
} from "../input-group";
import { Button } from "../button";
import { Image as ImageIcon, Smile, MapPin, X } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { handleCreatingPost } from "@/lib/server actions/posts";
import {
  CreatePostClientTypes,
  createPostSchemaClient,
} from "@/lib/schemas/post";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "../form";
import { Input } from "../input";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function CreatePostClient() {
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [selectedImageTempUrls, setSelectedImageTempUrls] = useState<string[]>(
    []
  );

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const urls = selectedImages.map((image) => URL.createObjectURL(image));
    setSelectedImageTempUrls(urls);
  }, [selectedImages]);
  const form = useForm<CreatePostClientTypes>({
    resolver: zodResolver(createPostSchemaClient),
    defaultValues: {
      title: "",
      content: "",
      images: [],
    },
  });

  const { mutate: createPostMutate, isPending: createPostPending } =
    useMutation({ mutationFn: handleCreatingPost });

  function handleRemovingSelectedImage(img: string) {
    const index = selectedImageTempUrls.indexOf(img);

    if (index !== -1) {
      URL.revokeObjectURL(img);

      setSelectedImages((prev) => prev.filter((_, i) => i !== index));
      setSelectedImageTempUrls((prev) => prev.filter((_, i) => i !== index));
    }
  }
  return (
    <section className="w-full bg-white dark:bg-zinc-950 border rounded-2xl p-4 shadow-sm flex flex-col gap-3">
      <div className="flex flex-col">
        <h1 className="text-lg font-semibold tracking-tight">Create Post</h1>
        <p className="text-xs text-muted-foreground">
          Is there something on your mind?
        </p>
      </div>

      <Form {...form}>
        <form action="">
          <InputGroup className="bg-muted/50 rounded-xl border-none focus-within:ring-1 focus-within:ring-pink-400 focus-within:bg-white transition-all duration-200">
            <InputGroupAddon className="" align={"block-start"}>
              <Input
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                ref={fileInputRef}
                onChange={(e: ChangeEvent<HTMLInputElement>) => {
                  const files = e.target.files;

                  if (files) {
                    setSelectedImages((prev) => [...prev, ...files]);
                    console.log(selectedImageTempUrls);
                    console.log(selectedImages);
                  }
                }}
              />

              <div className="flex gap-4 justify-self-start py-2 ">
                {selectedImageTempUrls.map((image) => (
                  <div className="relative w-fit" key={image}>
                    <Button
                      type="button"
                      className="absolute -top-2 -right-2 size-5 rounded-full p-0 shadow-sm border border-border"
                      size="icon"
                      onClick={() => handleRemovingSelectedImage(image)}
                    >
                      <X size={12} />
                    </Button>

                    <Image
                      src={image}
                      width={50}
                      height={50}
                      alt="selected image"
                      className="rounded-md border object-cover"
                    />
                  </div>
                ))}
              </div>
            </InputGroupAddon>

            <InputGroupTextarea
              placeholder="The weather is nice today! Write something..."
              className="min-h-[100px] border-none shadow-none focus-visible:ring-0 resize-none bg-transparent text-base py-3 px-4"
            />

            <InputGroupAddon
              align={"block-end"}
              className="px-3 pb-3 border-none bg-transparent"
            >
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    type="button"
                    className="size-8 text-muted-foreground hover:text-pink-500 hover:bg-pink-50"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <ImageIcon size={18} />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="size-8 text-muted-foreground hover:text-pink-500 hover:bg-pink-50"
                  >
                    <Smile size={18} />
                  </Button>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="size-8 text-muted-foreground hover:text-pink-500 hover:bg-pink-50"
                  >
                    <MapPin size={18} />
                  </Button>
                </div>
                <Button
                  size="sm"
                  className="bg-pink-500 hover:bg-pink-600 text-white rounded-full px-5 font-medium transition-all active:scale-95"
                >
                  Post
                </Button>
              </div>
            </InputGroupAddon>
          </InputGroup>
        </form>
      </Form>
    </section>
  );
}
