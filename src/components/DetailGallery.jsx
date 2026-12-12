"use client";

import Image from "next/image";
import { useState } from "react";

// One large view with thumbnails beneath, like a product page gallery.
// All views stay mounted so switching is an instant cross-fade.
export function DetailGallery({ views }) {
    const [index, setIndex] = useState(0);
    const count = views.length;
    const go = (step) => setIndex((i) => (i + step + count) % count);
    const pad = (n) => String(n).padStart(2, "0");

    const onKeyDown = (e) => {
        const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
        if (!step) return;
        e.preventDefault();
        go(step);
    };

    return (
        <div className="gallery">
            <div
                className="gallery-stage"
                role="group"
                aria-roledescription="gallery"
                aria-label={`${views[index].caption}, view ${index + 1} of ${count}`}
                tabIndex={0}
                onKeyDown={onKeyDown}
            >
                {views.map((view, i) => (
                    <Image
                        key={view.caption}
                        src={view.image}
                        alt={i === index ? view.alt : ""}
                        aria-hidden={i !== index}
                        placeholder="blur"
                        fill
                        sizes="(max-width: 899px) 100vw, 960px"
                        className={i === index ? "is-current" : undefined}
                    />
                ))}
                <span className="gallery-count" aria-hidden="true">
                    {pad(index + 1)} / {pad(count)}
                </span>
                <div className="gallery-arrows">
                    <button type="button" className="rotate" aria-label="Previous view" onClick={() => go(-1)}>
                        <svg viewBox="0 0 20 20" aria-hidden="true" fill="none">
                            <path d="M8 5.5 3.5 10 8 14.5M4 10h12.5" />
                        </svg>
                    </button>
                    <button type="button" className="rotate" aria-label="Next view" onClick={() => go(1)}>
                        <svg viewBox="0 0 20 20" aria-hidden="true" fill="none">
                            <path d="M12 5.5 16.5 10 12 14.5M16 10H3.5" />
                        </svg>
                    </button>
                </div>
            </div>

            <p className="gallery-caption" aria-live="polite">
                <strong>{views[index].caption}</strong> {views[index].note}
            </p>

            <ul className="gallery-thumbs">
                {views.map((view, i) => (
                    <li key={view.caption}>
                        <button
                            type="button"
                            aria-pressed={i === index}
                            aria-label={`Show ${view.caption}`}
                            onClick={() => setIndex(i)}
                        >
                            <span className="gallery-thumb">
                                <Image src={view.image} alt="" placeholder="blur" fill sizes="200px" />
                            </span>
                            <span className="gallery-thumb-label">{view.caption}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
