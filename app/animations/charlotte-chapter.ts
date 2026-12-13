import { gsap } from "gsap";
import styles from "../components/meet-charlotte.module.css";

export function chapterTimeline(trigger: Element, start = "top 85%") {
  return gsap.timeline({
    scrollTrigger: { trigger, start, once: true },
    defaults: { ease: "power3.out" },
  });
}

export function liftTitle(timeline: gsap.core.Timeline, title: Element, at: number) {
  timeline.from(title.querySelectorAll(`.${styles.chapterLine}`), {
    yPercent: 150,
    duration: 0.8,
    stagger: 0.08,
  }, at);
}

export function unveilPhoto(timeline: gsap.core.Timeline, photo: Element, at: number) {
  timeline.fromTo(photo, { clipPath: "inset(100% 0% 0% 0%)" }, {
    clipPath: "inset(0% 0% 0% 0%)",
    duration: 0.85,
    ease: "power2.inOut",
    clearProps: "clipPath",
  }, at);
}

/** Le mot manuscrit s’écrit de gauche à droite, comme une signature. */
export function writeScript(timeline: gsap.core.Timeline, script: Element, at: number) {
  timeline.fromTo(script, { clipPath: "inset(0% 100% 0% 0%)" }, {
    clipPath: "inset(0% 0% 0% 0%)",
    duration: 0.7,
    clearProps: "clipPath",
  }, at);
}

export function revealChapterCopy(section: HTMLElement) {
  const copy = section.querySelector(`.${styles.copy}`);
  if (!copy) return;
  chapterTimeline(copy, "top 92%").from(copy.children, {
    opacity: 0,
    y: 12,
    duration: 0.6,
    stagger: 0.08,
  }, 0);
}
