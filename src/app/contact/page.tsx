"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ContactRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/certifications");
  }, [router]);

  return (
    <section className="min-h-[calc(100vh-4rem)] md:min-h-[calc(100vh-5rem)] flex flex-col items-center justify-center px-6 text-center gap-3">
      <p className="font-sans text-sm text-zinc-400">
        Redirecting to Certifications…
      </p>
      <Link
        href="/certifications"
        className="font-sans text-xs text-white underline hover:text-zinc-300"
      >
        Click here if you are not redirected automatically
      </Link>
    </section>
  );
}
