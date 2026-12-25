import { FadeInBox } from "@/components/FadeInBox";
import Logo from "@/components/Logo";
import { TypingText } from "@/components/TypingText";
import { LOGO } from "@/constants/shared-name";
import { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";

export const metadata: Metadata = {
  title: "Skills",
};

export default function Skills() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-y-4 p-4">
      {/* Logo */}
      <ViewTransition name={LOGO}>
        <Link href="/">
          <Logo />
        </Link>
      </ViewTransition>

      {/* Skills */}
      <FadeInBox>
        <TypingText>
          <h1 className="mb-4">Skills</h1>
          <ul className="flex flex-col gap-y-4">
            <li>
              <h2>フロントエンド</h2>
              <span>
                HTML / CSS / JavaScript / TypeScript
                <br />
                React / Next.js / Tailwind CSS / GSAP
              </span>
            </li>
            <li>
              <h2>バックエンド</h2>
              <span>Java / Spring Framework / PHP</span>
            </li>
            <li>
              <h2>データベース / BaaS</h2>
              <span>PostgreSQL / Supabase</span>
            </li>
            <li>
              <h2>CMS</h2>
              <span>WordPress / microCMS</span>
            </li>
            <li>
              <h2>ツール</h2>
              <span>Git / GitHub / Figma</span>
            </li>
          </ul>
        </TypingText>
      </FadeInBox>
    </main>
  );
}
