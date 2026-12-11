import React from "react";
import { ArrowRight } from "lucide-react";
import "./topicHero.css";
import "./solutionsVisualNav.css";


const copy = {
  hu: {
    aria: "Megoldások vizuális navigáció",
    items: [
      ["Tudatos bőrápolás", "Hatóanyagok, formulák és célzott megoldások.", "#ingredients"],
      ["Technológia otthon", "LED, RF, lézer, mikroáram és más beauty tech.", "#beauty-tech-guide"],
      ["Belső egyensúly", "Wellness, vitalitás és mindennapi jóllét.", "#wellness"],
      ["Healthy aging", "Tudatos öregedés, hosszú élet és életminőség.", "#longevity"],
    ],
  },
  en: {
    aria: "Solutions visual navigation",
    items: [
      ["Intentional skincare", "Actives, formulas and targeted solutions.", "#ingredients"],
      ["Technology at home", "LED, RF, laser, microcurrent and more.", "#beauty-tech-guide"],
      ["Inner balance", "Wellness, vitality and everyday wellbeing.", "#wellness"],
      ["Healthy aging", "Longevity, aging well and quality of life.", "#longevity"],
    ],
  },
  de: {
    aria: "Visuelle Navigation Lösungen",
    items: [
      ["Bewusste Hautpflege", "Wirkstoffe, Formulierungen und gezielte Lösungen.", "#ingredients"],
      ["Technologie zu Hause", "LED, RF, Laser, Mikrostrom und mehr.", "#beauty-tech-guide"],
      ["Innere Balance", "Wellness, Vitalität und tägliches Wohlbefinden.", "#wellness"],
      ["Healthy Aging", "Longevity, gesundes Altern und Lebensqualität.", "#longevity"],
    ],
  },
};

const DESKTOP = { video: "/media/solutions/solutions-hero.mp4", poster: "/media/solutions/solutions-hero-poster.jpg" };
// Phones get their own cut: the subject of every scene sits to the right of
// the translucent link panel instead of behind it.
const PHONE = { video: "/media/solutions/solutions-hero-mobile.mp4", poster: "/media/solutions/solutions-hero-mobile-poster.jpg" };
const PHONE_QUERY = "(max-width: 620px)";

// Solutions page hero: one looping video (photos and the Galaxy G1-MAX clip
// cut together) behind a navy rail with the four topic links. The page's
// semantic h1 stays in main.jsx, so this block has no heading of its own.
export function SolutionsVisualNav({ lang = "hu" }) {
  const t = copy[lang] || copy.hu;
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const phone = typeof window !== "undefined" && window.matchMedia?.(PHONE_QUERY).matches;
  const { video: VIDEO, poster: POSTER } = phone ? PHONE : DESKTOP;
  return (
    <section className="topicHero solutionsVideoHero" aria-label={t.aria}>
      {reduceMotion ? (
        <div className="topicHeroSlides" aria-hidden="true">
          <div className="topicHeroSlide isActive" style={{ backgroundImage: `url("${POSTER}")` }} />
        </div>
      ) : (
        <>
          <video key={VIDEO} className="topicHeroVideo" autoPlay muted loop playsInline preload="metadata" poster={POSTER} aria-hidden="true">
            <source src={VIDEO} type="video/mp4" />
          </video>
          <div className="topicHeroVideoShade" aria-hidden="true" />
        </>
      )}
      <div className="topicHeroRail">
        <div className="topicHeroBody">
          <nav className="topicHeroNav solutionsHeroNav" aria-label={t.aria}>
            {t.items.map(([title, desc, href]) => (
              <a key={href} href={href}>
                <span>
                  {title}
                  <small>{desc}</small>
                </span>
                <ArrowRight size={14} />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
