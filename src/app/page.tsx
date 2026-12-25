import Logo from "@/components/Logo";
import { LOGO } from "@/constants/shared-name";
import Link from "next/link";
import { ViewTransition } from "react";

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center">
      {/* Logo */}
      <ViewTransition name={LOGO}>
        <h1>
          <Link href="/about">
            <Logo />
          </Link>
        </h1>
      </ViewTransition>
    </main>
  );
}
