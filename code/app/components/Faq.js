"use client";

import { useState } from "react";
import { ChevronDown } from "./icons";

export default function Faq({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (items.length === 0) return null;

  return (
    <section id="faq" className="ds-section border-t border-border">
      <div className="ds-container">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="ds-eyebrow">FAQ</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">Common questions.</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              What the score means, where the data comes from, and how to use the
              report responsibly.
            </p>
          </div>

          <div className="space-y-2.5">
            {items.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div key={item.question} className="ds-panel overflow-hidden">
                  <button
                    type="button"
                    aria-controls={`faq-answer-${index}`}
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-surface-hover"
                  >
                    {item.question}
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-faint transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <div
                    id={`faq-answer-${index}`}
                    hidden={!isOpen}
                    className="border-t border-border px-4 py-3.5 text-sm leading-relaxed text-muted"
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
