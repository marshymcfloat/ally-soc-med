import PostDataContainer from "@/components/ui/post/PostDataContainer";
import ProfileCard from "@/components/ui/Profile/ProfileCard";
import CreatePostClient from "@/components/ui/post/CreatePostClient";

export default function page() {
  return (
    <main className="min-h-screen w-screen  relative grid grid-cols-8 gap-4 px-24 py-12">
      <ProfileCard />
      <section className="col-span-4 flex flex-col gap-4">
        <CreatePostClient />
        <PostDataContainer />
      </section>
      <ProfileCard />
    </main>
  );
}
