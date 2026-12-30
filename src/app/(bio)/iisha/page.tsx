import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { ICMark } from "@/components/brand/ICMark";
import { BioReel } from "@/components/funnel/BioReel";
import { InstagramIcon, TikTokIcon, YoutubeIcon } from "@/components/ui/SocialIcons";
import { bioPage } from "@/lib/bioPage";
import { business, links } from "@/lib/site";
import { shareMeta } from "@/lib/share";

/**
 * /iisha: the one link in Iisha's TikTok and Instagram bios. Content lives in src/lib/bioPage.ts.
 * No site header, footer or website link on purpose (Iisha, Dec 2026). Never rename the route once it is in her bios.
 */
export const metadata: Metadata = {
  ...shareMeta("/iisha"),
  title: "Iisha C. Silver: masterclass, YouTube and discovery calls",
  description: "Pick your door: Iisha's free live masterclass, her YouTube show Beyond the Hair, a discovery call, or the free Hair Health Red Flags checklist.",
  alternates: { canonical: "/iisha" },
  robots: { index: false, follow: true },
};
export const viewport: Viewport = { themeColor: "#1d1022", colorScheme: "dark", width: "device-width", initialScale: 1 };

const ext = (h: string) => (h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});
const d = (n: number) => ({ ["--d" as string]: n });

export default function BioPage() {
  const { motto, video, main, episode } = bioPage;
  const doors = bioPage.doors.filter((x) => x.show);
  return (
    <main id="main" className="grid min-h-svh items-center bg-plum-950 bg-[radial-gradient(90%_55%_at_50%_0%,#4a2659,transparent)] px-4 pb-8 pt-6 text-bone sm:py-10">
      <style>{`html{background:#1d1022;scrollbar-color:#b8955a #1d1022}::-webkit-scrollbar-track{background:#1d1022}::-webkit-scrollbar-thumb{background:linear-gradient(#dcc394,#b8955a);border-color:#1d1022}`}</style>
      <div className="mx-auto grid w-full max-w-[30rem] grid-cols-[1.02fr_1fr] gap-x-3.5 gap-y-4 [grid-template-areas:'intro_intro''film_doors''more_more'] lg:max-w-[60rem] lg:grid-cols-[minmax(0,25rem)_minmax(0,1fr)] lg:grid-rows-[auto_auto_1fr] lg:gap-x-16 lg:gap-y-6 lg:[grid-template-areas:'film_intro''film_doors''film_more']">
        <div className="[grid-area:intro]">
          <h1 className="rise flex items-center justify-center gap-3.5" style={d(0)}>
            <ICMark className="h-16 w-auto text-brass-soft lg:h-20" title="I.C. Beauty" />
            <span className="flex flex-col text-left leading-none">
              <span className="font-display text-[2.1rem] leading-none lg:text-[2.7rem]">Iisha C. Silver</span>
              <span className="mt-2 font-sans text-[0.82rem] tracking-normal text-bone/80 lg:text-[0.95rem]">{business.owner.title}</span>
            </span>
          </h1>
          <p className="eyebrow rise mt-4 text-center text-[0.66rem] text-brass-soft" style={d(1)}>{motto}</p>
          {main.show && (
            <a href={main.href} className="rise group mt-4 flex min-h-[4.5rem] items-center gap-3.5 rounded-card bg-[linear-gradient(135deg,#f0dcae,#dcc394_45%,#c5a266)] p-2.5 pr-4 text-plum-950 shadow-lg shadow-black/30 transition hover:brightness-105" style={d(2)}>
              <span className="relative h-[3.6rem] w-[2.8rem] shrink-0 overflow-hidden rounded-md ring-1 ring-plum-900/15"><Image src={main.image} alt="" fill sizes="48px" className="object-cover" /></span>
              <span className="flex-1">
                <span className="block text-[1.12rem] font-semibold leading-tight">{main.title}</span>
                <span className="mt-0.5 block text-[0.86rem] font-medium leading-snug text-plum-900">{main.sub}</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 transition group-hover:translate-x-1" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="rise [grid-area:film]" style={d(3)}><BioReel {...video} /></div>

        <nav aria-label="Pick your door" className="flex min-w-0 flex-col gap-2.5 [grid-area:doors] lg:grid lg:grid-cols-3 lg:gap-4">
          {doors.map((x, i) => (
            <a key={x.title} href={x.href} {...ext(x.href)} className="rise group flex min-h-0 flex-1 items-center gap-2.5 rounded-card border border-brass/35 bg-plum-900/80 p-2 transition hover:border-brass-soft hover:bg-plum-800 lg:flex-col lg:p-4 lg:text-center" style={d(4 + i)}>
              <span className="arch relative aspect-[3/4] h-full max-h-24 min-h-16 shrink-0 overflow-hidden ring-1 ring-brass-soft lg:h-auto lg:max-h-none lg:w-full">
                <Image src={x.image} alt="" fill sizes="(min-width:1024px) 160px, 72px" className="object-cover transition duration-700 group-hover:scale-105" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[1rem] leading-none text-brass-soft lg:text-[1.2rem]">{i + 1}</span>
                <span className="mt-1 block text-[0.96rem] font-medium leading-tight lg:text-[1.1rem]">{x.title}</span>
                <span className="mt-0.5 block text-[0.78rem] leading-tight text-bone/80 lg:text-[0.85rem]">{x.sub}</span>
                {x.href.startsWith("http") && <span className="sr-only"> (opens in a new tab)</span>}
              </span>
            </a>
          ))}
        </nav>

        <div className="[grid-area:more]">
          {episode.show && (
            <a href={episode.href} {...ext(episode.href)} className="rise group flex items-center gap-3.5 overflow-hidden rounded-card border border-brass/35 bg-plum-900/80 pr-4 transition hover:border-brass-soft hover:bg-plum-800" style={d(7)}>
              <span className="relative aspect-video w-[9.2rem] shrink-0 lg:w-[12rem]"><Image src={episode.image} alt="" fill sizes="192px" className="object-cover" /></span>
              <span className="min-w-0 flex-1 py-2.5">
                <span className="block text-[0.78rem] font-medium leading-tight text-brass-soft">{episode.eyebrow}</span>
                <span className="mt-1 block text-[0.95rem] font-medium leading-tight lg:text-[1.05rem]">{episode.title}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
              <Play className="h-4 w-4 shrink-0 fill-brass-soft text-brass-soft" aria-hidden="true" />
            </a>
          )}
          <ul className="mt-5 flex justify-center gap-3" aria-label="Follow Iisha">
            {[
              { h: links.instagram, l: "Instagram", I: InstagramIcon },
              { h: links.tiktok, l: "TikTok", I: TikTokIcon },
              { h: links.youtube, l: "YouTube", I: YoutubeIcon },
            ].map(({ h, l, I }) => (
              <li key={l}><a href={h} target="_blank" rel="noopener noreferrer" aria-label={`${l} (opens in a new tab)`} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-bone/25 transition hover:border-brass-soft hover:text-brass-soft"><I className="h-[18px] w-[18px]" aria-hidden="true" /></a></li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
