"use client";

import type { ReactNode } from "react";
import { useSectionMotion } from "./section-motion";
import { chapterTimeline, liftTitle } from "./charlotte-chapter";
import styles from "../components/meet-charlotte.module.css";

function animatePaperFirst(section: HTMLElement) {
  const title = section.querySelector("h3");
  const link = section.querySelector("a");
  if (!title || !link) return;

  const timeline = chapterTimeline(title);
  liftTitle(timeline, title, 0);
  timeline
    .from(section.querySelectorAll("p > span"), {
      y: 12, opacity: 0, duration: 0.6, stagger: 0.08,
    }, 0.2)
    .from(link, { opacity: 0, duration: 0.5 }, 0.35);
}

export function PaperFirstMotion({ children }: { children: ReactNode }) {
  const scope = useSectionMotion(animatePaperFirst);
  return <section ref={scope} id="paper-first" className={styles.paperPause} aria-labelledby="paper-first-title">{children}</section>;
}
