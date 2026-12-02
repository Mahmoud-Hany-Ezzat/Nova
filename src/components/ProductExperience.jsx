"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { chapters, colorways } from "../product";
import { clamp01, scenes } from "../experience/scenes";
import { SceneErrorBoundary } from "../experience/SceneErrorBoundary";
import { BuyBox } from "./BuyBox";

// Request the WebGL chunk as soon as this module runs on the client, so it
// downloads in parallel with hydration (the GLB and Draco files are already
// preloaded by the root layout).
const experienceModule = typeof window === "undefined" ? null : import("../experience/Experience");
const Experience = dynamic(
    () => (experienceModule ?? import("../experience/Experience")).then((m) => m.Experience),
    { ssr: false, loading: () => <div className="stage-placeholder" aria-hidden="true" /> },
);

// Higher = the camera catches up with the scroll position faster.
const SCRUB_RATE = 6;

export function ProductExperience() {
    const [colorway, setColorway] = useState(colorways[0]);
    const [sceneActive, setSceneActive] = useState(true);
    const sectionRef = useRef(null);
    const blockRefs = useRef([]);
    const chapterLinkRefs = useRef([]);
    const progressFillRef = useRef(null);
    const progressRef = useRef(0);

    useEffect(() => {
        const section = sectionRef.current;
        const blocks = blockRefs.current;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const last = blocks.length - 1;
        let target = 0;
        let current = 0;
        let frame = 0;
        let lastTime = 0;
        let activeIndex = -1;

        const render = (progress) => {
            progressRef.current = progress;
            if (progressFillRef.current) progressFillRef.current.style.transform = `scaleY(${progress})`;

            const index = Math.round(progress * last);
            if (index !== activeIndex) {
                activeIndex = index;
                chapterLinkRefs.current.forEach((link, i) => {
                    if (link) link.toggleAttribute("aria-current", i === index);
                });
            }
        };

        // Progress follows whichever block is crossing the middle of the
        // viewport, so the camera lands on a chapter's waypoint exactly when
        // that chapter is centred, whatever the blocks' heights.
        const measure = () => {
            const mid = window.innerHeight / 2;
            const centers = blocks.map((block) => {
                const rect = block.getBoundingClientRect();
                return rect.top + rect.height / 2;
            });
            if (mid <= centers[0]) {
                target = 0;
                return;
            }
            for (let i = 0; i < last; i++) {
                if (mid <= centers[i + 1]) {
                    target = clamp01((i + (mid - centers[i]) / (centers[i + 1] - centers[i])) / last);
                    return;
                }
            }
            target = 1;
        };

        const tick = (now) => {
            const delta = lastTime ? Math.min((now - lastTime) / 1000, 0.1) : 1 / 60;
            lastTime = now;
            current = reduceMotion.matches
                ? target
                : current + (target - current) * (1 - Math.exp(-SCRUB_RATE * delta));
            if (Math.abs(target - current) < 0.0005) current = target;
            render(current);

            if (current === target) {
                frame = 0;
                lastTime = 0;
            } else {
                frame = requestAnimationFrame(tick);
            }
        };

        const onScroll = () => {
            measure();
            if (!frame) frame = requestAnimationFrame(tick);
        };

        measure();
        current = target;
        render(current);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        // Stop rendering WebGL frames once the stage is off screen.
        const observer = new IntersectionObserver(([entry]) => setSceneActive(entry.isIntersecting));
        observer.observe(section);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            observer.disconnect();
        };
    }, []);

    const goTo = (index) => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        blockRefs.current[index]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    };

    return (
        <section id="overview" className="pdp" ref={sectionRef} aria-label="Nova product details">
            <div className="pdp-stage">
                <div className="stage-canvas">
                    <SceneErrorBoundary>
                        <Experience progressRef={progressRef} tint={colorway.tint} active={sceneActive} />
                    </SceneErrorBoundary>
                </div>
                <nav className="stage-chapters" aria-label="Product chapters">
                    <span className="stage-track" aria-hidden="true">
                        <span ref={progressFillRef} className="stage-track-fill" />
                    </span>
                    <ol>
                        {scenes.map((scene, i) => (
                            <li key={scene.id}>
                                <button
                                    type="button"
                                    ref={(el) => (chapterLinkRefs.current[i] = el)}
                                    onClick={() => goTo(i)}
                                    aria-current={i === 0 ? "true" : undefined}
                                >
                                    {scene.label}
                                </button>
                            </li>
                        ))}
                    </ol>
                </nav>
                <p className="stage-caption" aria-live="polite">
                    {colorway.name}
                </p>
            </div>

            <div className="pdp-info">
                <div className="pdp-block pdp-block-buy" ref={(el) => (blockRefs.current[0] = el)}>
                    <BuyBox colorway={colorway} onColorwayChange={setColorway} />
                </div>
                {chapters.map((chapter, i) => (
                    <article
                        key={chapter.id}
                        id={chapter.id}
                        className="pdp-block chapter"
                        ref={(el) => (blockRefs.current[i + 1] = el)}
                    >
                        <span className="chapter-index">{chapter.index}</span>
                        <h2 className="chapter-title">{chapter.title}</h2>
                        <p className="chapter-body">{chapter.body}</p>
                        {chapter.note && <p className="chapter-note">{chapter.note}</p>}
                    </article>
                ))}
            </div>
        </section>
    );
}
