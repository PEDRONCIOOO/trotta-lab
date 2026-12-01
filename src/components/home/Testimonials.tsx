"use client";

import { useRef } from "react";
import Image from "next/image";
import { Eyebrow, Reveal, Section } from "@/ui/components";
import type { Testimonial } from "@/app/resources/content";
import styles from "./Testimonials.module.scss";

type TestimonialsProps = {
  testimonials: {
    eyebrow: string;
    featured: { logo?: string; quote: string };
    items: Testimonial[];
    disclaimer?: string;
  };
};

export function Testimonials({ testimonials }: TestimonialsProps) {
  const rail = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => rail.current?.scrollBy({ left: 360 * dir, behavior: "smooth" });

  return (
    <Section id="depoimentos" tone="dark-soft">
      <Eyebrow>{testimonials.eyebrow}</Eyebrow>
      {testimonials.featured.logo && (
        <Reveal className={styles.featuredLogo}>
          <Image src={testimonials.featured.logo} alt="Logo" width={120} height={40} />
        </Reveal>
      )}
      <Reveal as="blockquote" className={styles.big}>
        &ldquo;{testimonials.featured.quote}&rdquo;
      </Reveal>

      <div className={styles.rail} ref={rail}>
        {testimonials.items.map((t) => (
          <article key={t.brand} className={`${styles.card} card cut`}>
            <div className={styles.brand}>
              {t.logo && <Image src={t.logo} alt={t.brand} width={28} height={28} className={styles.logo} />}
              {t.brand}
            </div>
            <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
          </article>
        ))}
      </div>
      <div className={styles.nav}>
        <button type="button" aria-label="Anterior" onClick={() => scroll(-1)}>←</button>
        <button type="button" aria-label="Próximo" onClick={() => scroll(1)}>→</button>
      </div>
      {testimonials.disclaimer && <p className={styles.fine}>{testimonials.disclaimer}</p>}
    </Section>
  );
}
