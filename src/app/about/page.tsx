import { FadeInBox } from "@/components/FadeInBox";
import Logo from "@/components/Logo";
import { TypingText } from "@/components/TypingText";
import { LOGO } from "@/constants/shared-name";
import { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";

export const metadata: Metadata = {
  title: "About",
};

export default function About() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-y-4 p-4">
      {/* Logo */}
      <ViewTransition name={LOGO}>
        <Link href="/skills">
          <Logo />
        </Link>
      </ViewTransition>

      {/* About */}
      <FadeInBox>
        <TypingText>
          <h1 className="mb-4">About</h1>
          <p>
            HTML、CSS、JavaScript、PHP、WordPressを独学で習得し、約2年間、Webサイト制作に従事しました。
            <br />
            その後、半年間の職業訓練でJava、SQL、Spring
            Framework、Git、GitHub、生成AIについて学び、現在は就職活動をしています。
            <br />
            あわせて、React、TypeScript、Next.js、Tailwind
            CSS、GSAP、Supabase、microCMS、Figmaの学習にも取り組んでいます。
          </p>
        </TypingText>
      </FadeInBox>
    </main>
  );
}
