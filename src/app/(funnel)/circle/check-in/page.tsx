import type { Metadata } from "next";
import Image from "next/image";
import { Clock3 } from "lucide-react";
import { img } from "@/lib/images";
import { shareMeta } from "@/lib/share";
import { CircleCheckInForm } from "@/components/funnel/CircleCheckInForm";
import { CHECKIN_PATH } from "@/lib/circleCheckin";

export const metadata: Metadata = {
  ...shareMeta(CHECKIN_PATH),
  title: "Your 5-Minute Check-In · The H.A.I.R. Circle",
  description: "A moment to notice where you are and celebrate how far you've come.",
  alternates: { canonical: CHECKIN_PATH },
  robots: { index: false, follow: false },
};

/** Members-only survey, shared as a pinned link inside the Circle on Skool. Answers land in Iisha's owner dashboard. */
export default function CheckInPage() {
  return (
    <section className="min-h-dvh bg-sand/60 pb-20 pt-24 sm:pt-28">
      <div className="container-x max-w-3xl">
        <header className="text-center">
          <p className="eyebrow text-amethyst">The H.A.I.R. Circle</p>
          <h1 className="mt-5 text-[clamp(2.4rem,1.5rem+3.6vw,4rem)] leading-[1.04] text-plum-900">
            Your <span className="italic-accent text-amethyst">5-Minute</span> Check-In
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lede text-plum-700">A moment to notice where you are and celebrate how far you&apos;ve come.</p>
          <div className="mt-7 flex items-center justify-center gap-4">
            <span className="relative block h-12 w-12 overflow-hidden rounded-full ring-1 ring-brass/60 ring-offset-2 ring-offset-sand">
              {img("iisha-portrait") && <Image src={img("iisha-portrait")!} alt="" fill sizes="48px" className="object-cover" style={{ objectPosition: "72% 22%" }} />}
            </span>
            <p className="text-left text-[0.88rem] leading-snug text-plum-700">
              <span className="block text-plum-900">Iisha C. Silver</span>Hair Wellness Coach
            </p>
            <span className="h-8 w-px bg-plum-800/15" aria-hidden="true" />
            <p className="flex items-center gap-1.5 text-[0.85rem] text-plum-700"><Clock3 className="h-4 w-4 text-amethyst" aria-hidden="true" />About 5 minutes</p>
          </div>
        </header>
        <div className="mt-10 rounded-card bg-paper p-6 shadow-[0_40px_80px_-50px_rgba(36,19,42,0.55)] sm:p-10">
          <CircleCheckInForm />
        </div>
      </div>
    </section>
  );
}
