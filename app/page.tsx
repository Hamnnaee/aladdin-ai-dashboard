"use client";

import React, { useRef } from "react";
import Card from "@/components/card";
import { sections } from "@/data/cardsdata";

// -------------------- Types --------------------
interface CardType {
  smallTitle: string;
  mainTitle: string;
  text: string;
  image: string;
  link: string;
}

interface Section {
  title: string;
  exploreLink: string;
  cards: CardType[];
}

// -------------------- Component --------------------
export default function HomePage() {
  const scrollRefs = useRef<(HTMLDivElement | null)[]>([]);

  const scrollCards = (index: number, direction: "left" | "right") => {
    const container = scrollRefs.current[index];
    if (!container) return;

    const card = container.querySelector(".card") as HTMLElement;
    if (!card) return;

    // Get the gap from CSS
    const gap = parseInt(getComputedStyle(container).gap) || 0;

    // Calculate how many cards are fully visible
    const visibleCards = Math.round(container.clientWidth / (card.offsetWidth + gap)) || 1;

    // Scroll by exactly the number of visible cards
    const scrollAmount = (card.offsetWidth + gap) * visibleCards;

    container.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="content-area">
      {sections.map((section: Section, index: number) => (
        <div key={index} className="section">
          <div className="section-header">
            <h2 className="section-title">{section.title}</h2>
            <a href={section.exploreLink}>
              <button className="explore-btn">Tap to Explore</button>
            </a>
          </div>

          <div className="carousel-container">
            {/* Scroll Left */}
            <button
              className="scroll-btn left"
              onClick={() => scrollCards(index, "left")}
            >
              &#10094;
            </button>

            {/* Cards Wrapper */}
            <div
              className="cards-wrapper"
              ref={(el: HTMLDivElement | null) => {
                scrollRefs.current[index] = el;
              }}
            >
              {section.cards.map((card: CardType, i: number) => (
                <Card key={i} {...card} />
              ))}
            </div>

            {/* Scroll Right */}
            <button
              className="scroll-btn right"
              onClick={() => scrollCards(index, "right")}
            >
              &#10095;
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}


