"use client";

import { useSession } from "next-auth/react";
import AuthClient from "../auth/AuthClient";
import { Button } from "../button";
import { Card, CardContent, CardHeader, CardTitle } from "../card";
import { LogOut, Settings, User } from "lucide-react";
import LogoutAlert from "./LogoutAlert";

export default function ProfileCard() {
  const { data: session, status } = useSession();

  let content;

  if (status === "unauthenticated") {
    content = (
      <>
        <p>Still has no account?</p>
        <AuthClient />
      </>
    );
  } else {
    content = (
      <>
        <ul className="flex flex-col gap-2 font-sans">
          <li className="font-medium bg-pink-200  p-2 rounded-md hover:bg-pink-300 transition-all cursor-pointer flex items-center gap-2  ">
            <User size={16} />
            {session?.user.username}
          </li>
          <li className="bg-pink-200 p-2 rounded-md hover:bg-pink-300 transition-all cursor-pointer flex items-center gap-2  ">
            <Settings size={16} />
            Settings
          </li>
          <li className="bg-pink-200 p-2 rounded-md hover:bg-pink-300 transition-all cursor-pointer flex items-center gap-2  ">
            <LogOut size={16} />
            <LogoutAlert />
          </li>
        </ul>
      </>
    );
  }

  return (
    <Card className="col-span-2 bg-pink-100 h-fit min-h-[400px]">
      <CardHeader className="">
        <CardTitle className="border-b-2 border-black/20  text-xl font-bold">
          Profile
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">{content}</CardContent>
    </Card>
  );
}
