import { prisma } from "@/prisma/client";
import { NextAuthOptions } from "next-auth";
import CredentialProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialProvider({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const isUserExists = await prisma.user.findUnique({
          where: { email: credentials?.email },
        });

        if (!isUserExists) {
          return null;
        }

        const isPasswordCorrect = await bcrypt.compare(
          credentials?.password,
          isUserExists.hashed_password
        );

        if (!isPasswordCorrect) {
          return null;
        }

        return isUserExists;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.email = user.email;
        token.id = user.id;
        token.username = user.username;
        token.name = user.name;
      }
      return token;
    },

    async session({ session, token }) {
      if (token) {
        session.user.email = token.email;
        session.user.id = token.id;
        session.user.username = token.username;
        session.user.name = token.name;
      }
      return session;
    },
  },
};
