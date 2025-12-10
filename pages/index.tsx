import Form from "@/components/Form";
import Header from "@/components/Header";
import PostFeed from "@/components/posts/PostFeed";
import useCurrentUser from "@/hooks/useCurrentUser";
import useUser from "@/hooks/useUser";
import { useRouter } from "next/router";
import { ClipLoader } from "react-spinners";

export default function Home() {
  const router = useRouter();
  const { userId } = router.query;

  return (
    <>
      <Header label="Home" />
      <Form placeholder="What's happening...?"/>
      <PostFeed userId={userId as string}/>
    </>
  );
}
