"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "../auth/auth-options";
import { prisma } from "@/prisma/client";
import { createPostSchemaServer } from "../schemas/post";

export async function handleCreatingPost(formData: FormData) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return {
        success: false,
        message: "You must be logged in to create a post",
      };
    }

    const rawFormData = Object.fromEntries(formData.entries());

    const rawFormDataWithAuthorId = {
      ...rawFormData,
      author_Id: session.user.id,
    };
    const validationResult = createPostSchemaServer.safeParse(
      rawFormDataWithAuthorId
    );

    if (!validationResult.success) {
      return {
        success: false,
        message: validationResult.error.message || "Invalid post data",
      };
    }

    const { title, content, images, author_Id } = validationResult.data;

    const newPost = await prisma.$transaction(async (tx) => {
      tx.postImage;
    });
  } catch (err) {}
}
export async function handleLiking(postId: number) {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    return { success: false, message: "You must be logged in to like a post" };
  }

  const post = await prisma.post.findUnique({ where: { id: postId } });

  if (!post) {
    return { success: false, message: "Post not found" };
  }

  const likedPost = await prisma.postLike.create({
    data: {
      liked_by_id: session.user.id,
      post_id: postId,
    },
  });
}
