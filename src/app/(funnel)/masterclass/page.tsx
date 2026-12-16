import type { Metadata } from "next";
import { links } from "@/lib/site";
import { shareMeta } from "@/lib/share";
import { JotformEmbed } from "@/components/forms/JotformEmbed";

/**
 * /masterclass: on-brand home for the H.A.I.R. Shift Masterclass registration (Nov 2026).
 * Every QR / video / social link for the class points HERE, never straight at Jotform, so the
 * form can change without reprinting or re-rendering anything. Copy is Iisha's own (Nov 14 email).
 * No date or time on the page at Iisha's request (Nov 15): the Jotform carries the details.
 * Dec 16: opening replaced with Iisha's ad-matched copy; portrait and checklist removed.
 */
export const metadata: Metadata = {
  ...shareMeta("/masterclass"),
  title: "The H.A.I.R. Shift Masterclass: free live class with Iisha",
  description: "Think Differently. Care Differently. Join Iisha C. Silver for a free live Zoom class on what healthy hair really requires, beyond products and styling.",
  alternates: { canonical: "/masterclass" },
  robots: { index: false, follow: true },
};

export default function MasterclassPage() {
  return (
    <section className="min-h-dvh bg-bone pb-16 pt-24 text-plum-900 sm:pt-28">
      <div className="mx-auto w-full max-w-2xl px-4">
        {/* Opening copy is Iisha's (Dec 16, 2026): no photo, no checklist, header flows straight into the form. */}
        <div className="flex flex-col items-center text-center">
          <p className="eyebrow rise text-amethyst" style={{ ["--d" as string]: 0 }}>
            I.C. Beauty &middot; Free Live Masterclass
          </p>
          <h1 className="rise mt-4 max-w-xl font-display text-[clamp(2.1rem,1.5rem+3vw,3.2rem)] leading-[1.06]" style={{ ["--d" as string]: 1 }}>
            You&rsquo;re intentional about every other area of your life. <span className="italic-accent text-amethyst">Why are you still second-guessing your hair?</span>
          </h1>
          <p className="rise mt-6 font-display text-[clamp(1.6rem,1.3rem+1.2vw,2.1rem)] leading-tight text-amethyst" style={{ ["--d" as string]: 2 }}>
            The H.A.I.R. Shift
          </p>
          <p className="eyebrow rise mt-2 text-brass-deep" style={{ ["--d" as string]: 3 }}>
            3 Beliefs Sabotaging Your Hair Routine
          </p>
          <p className="rise mt-5 max-w-lg text-[1.05rem] text-plum-700" style={{ ["--d" as string]: 4 }}>
            Discover how to stop wasting money, simplify your routine and make confident decisions about your hair.
          </p>
        </div>

        <div id="register" className="rise mt-10 scroll-mt-24 border-t border-plum-800/15 pt-8" style={{ ["--d" as string]: 5 }}>
          <JotformEmbed formId={links.masterclassFormId} title="H.A.I.R. Shift Masterclass registration form" />
        </div>
      </div>
    </section>
  );
}
