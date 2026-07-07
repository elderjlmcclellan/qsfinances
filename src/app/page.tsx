import LoginButton from "@/components/LoginButton";
import UserInfo from "@/components/UserInfo";
import Image from "next/image";

export default function Home() {
  return <>
    <nav>
      <Image src="/favicon.png" width="100" height="100" alt="logo" />
    </nav>
    <main>
      <h1>Finance Site</h1>

      <LoginButton />

      <UserInfo />
    </main>
  </>;
}