import { links } from "@/lib/site";

/**
 * SOCIAL BIO PAGE: icbeautyinyou.com/iisha
 * The one link Iisha puts in her TikTok and Instagram bios. This file is the whole page's content:
 * change a label, link or picture here, or set `show: false` to take something off.
 * It is separate from /links (the full website list). Iisha asked for NO link to the main website here:
 * people meet the site once they are in her world (Dec 2026).
 */
const from = "?utm_source=bio&utm_medium=social";

export const bioPage = {
  motto: "Healthy Awareness Is Rare",
  video: {
    src: "/videos/iisha-links-loop.mp4",
    poster: "/images/iisha-links-poster.jpg",
    label: "Silent preview of Iisha's masterclass, YouTube show and discovery calls",
  },
  /** The gold button at the top. */
  main: { show: true, title: "Free Red Flags Checklist", sub: "A 5-minute hair health self-check", href: `/hair-love${from}`, image: "/images/bio-checklist.webp" },
  /** The three doors beside the video (same order as the trailer). */
  doors: [
    { show: true, title: "Masterclass", sub: "Free, live on Zoom", href: `/masterclass${from}`, image: "/images/bio-masterclass.webp" },
    { show: true, title: "YouTube", sub: "Beyond the Hair", href: links.youtube, image: "/images/bio-youtube.webp" },
    { show: true, title: "Discovery call", sub: "15 minutes", href: `/book${from}`, image: "/images/bio-discovery.webp" },
  ],
  /** The newest full episode. Swap title, link and picture each week, or hide it. */
  episode: { show: true, eyebrow: "Watch the full episode", title: "3 Ways to Grow Your Business Before You Start", href: "https://www.youtube.com/watch?v=4i3lr1Rf1hU", image: "/images/bio-episode.webp" },
};
