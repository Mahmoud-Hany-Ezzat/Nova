"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { chapters, colorways } from "../product";
import { clamp01, scenes } from "../experience/scenes";
import { SceneErrorBoundary } from "../experience/SceneErrorBoundary";
import { BuyBox } from "./BuyBox";
import { MarkerPlate } from "./MarkerPlate";

// Request the WebGL chunk as soon as this module runs on the client, so it
// downloads in parallel with hydration (the GLB and Draco files are already
// preloaded by the root layout).
const experienceModule = typeof window === "undefined" ? null : import("../experience/Experience");
const Experience = dynamic(
    () => (experienceModule ?? import("../experience/Experience")).then((m) => m.Experience),
    { ssr: false, loading: () => <div className="stage-placeholder" aria-hidden="true" /> },
);

// The reading line: the middle of the viewport, or on phones (where the
// stage pins over the top of the screen) the middle of the area below it.
function readingLine() {
    const stage = document.querySelector(".pdp-stage");
    const stacked = window.matchMedia("(max-width: 899px)").matches;
    const top = stacked && stage ? stage.getBoundingClientRect().bottom : 0;
    return (Math.max(0, top) + window.innerHeight) / 2;
}

// Higher = the camera catches up with the scroll position faster.
const SCRUB_RATE = 6;
// The course drawn on the stage's map: a long loop that ends back near town.
const ROUTE = "M12 98 C 38 104, 52 70, 74 64 S 104 82, 122 66 S 136 22, 162 24 S 196 46, 188 84";
const MAP_BOX = "0 0 200 112";

const stateFor = (index, active) => (index < active ? "passed" : index === active ? "active" : "ahead");

export function ProductExperience() {
    const [colorway, setColorway] = useState(colorways[0]);
    const [sceneActive, setSceneActive] = useState(true);
    const sectionRef = useRef(null);
    const blockRefs = useRef([]);
    const markerRefs = useRef({}); // every plate and map dot that shows marker state
    const routeRef = useRef(null);
    const runnerRef = useRef(null);
    const dotRefs = useRef([]);
    const progressRef = useRef(0);

    useEffect(() => {
        const section = sectionRef.current;
        const blocks = blockRefs.current;
        const route = routeRef.current;
        const length = route.getTotalLength();
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const last = blocks.length - 1;
        let target = 0;
        let current = 0;
        let frame = 0;
        let lastTime = 0;
        let activeIndex = -1;

        // Pin each marker dot to its distance along the route.
        route.style.strokeDasharray = `${length}`;
        dotRefs.current.forEach((dot, i) => {
            const point = route.getPointAtLength((length * i) / last);
            dot.setAttribute("cx", point.x);
            dot.setAttribute("cy", point.y);
        });

        const render = (progress) => {
            progressRef.current = progress;

            // The course draws itself up to the runner as you scroll.
            route.style.strokeDashoffset = `${length * (1 - progress)}`;
            const at = route.getPointAtLength(length * progress);
            runnerRef.current.setAttribute("transform", `translate(${at.x} ${at.y})`);

            const index = Math.round(progress * last);
            if (index !== activeIndex) {
                activeIndex = index;
                Object.values(markerRefs.current).forEach((el) => {
                    if (!el) return;
                    const i = Number(el.dataset.marker);
                    el.dataset.state = stateFor(i, index);
                    if (el.tagName === "BUTTON") el.toggleAttribute("aria-current", i === index);
                });
            }
        };

        // Progress follows whichever block is crossing the middle of the
        // viewport, so the camera lands on a chapter's waypoint exactly when
        // that chapter is centred, whatever the blocks' heights.
        const measure = () => {
            const mid = readingLine();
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
        const block = blockRefs.current[index];
        if (!block) return;
        const rect = block.getBoundingClientRect();
        window.scrollTo({
            top: window.scrollY + rect.top + rect.height / 2 - readingLine(),
            behavior: reduce ? "auto" : "smooth",
        });
    };

    const registerMarker = (key) => (el) => {
        markerRefs.current[key] = el;
    };

    return (
        <section id="overview" className="pdp" ref={sectionRef} aria-label="Nova product details">
            <div className="pdp-stage">
                <div className="stage-canvas">
                    <SceneErrorBoundary>
                        <Experience progressRef={progressRef} tint={colorway.tint} active={sceneActive} />
                    </SceneErrorBoundary>
                </div>

                <nav className="course-map" aria-label="Course: product chapters">
                    <svg viewBox={MAP_BOX} className="course-svg" aria-hidden="true">
                        <path d={ROUTE} className="course-planned" />
                        <path d={ROUTE} className="course-run" ref={routeRef} />
                        {scenes.map((scene, i) => (
                            <circle
                                key={scene.id}
                                r="4"
                                className="course-dot"
                                data-marker={i}
                                data-state={stateFor(i, 0)}
                                ref={(el) => {
                                    dotRefs.current[i] = el;
                                    registerMarker(`dot-${i}`)(el);
                                }}
                            />
                        ))}
                        <g ref={runnerRef} className="course-runner">
                            <circle r="6.5" />
                        </g>
                    </svg>
                    <ol className="course-legend">
                        {scenes.map((scene, i) => (
                            <li key={scene.id}>
                                <button
                                    type="button"
                                    className="plate"
                                    data-marker={i}
                                    data-state={stateFor(i, 0)}
                                    aria-current={i === 0 ? "true" : undefined}
                                    aria-label={`${scene.marker}: ${scene.label}`}
                                    ref={registerMarker(`legend-${i}`)}
                                    onClick={() => goTo(i)}
                                >
                                    {scene.marker}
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
                    <div className="block-inner">
                        <MarkerPlate index={0} label={scenes[0].marker} innerRef={registerMarker("block-0")} />
                        <BuyBox colorway={colorway} onColorwayChange={setColorway} />
                    </div>
                </div>
                {chapters.map((chapter, i) => (
                    <article
                        key={chapter.id}
                        id={chapter.id}
                        className="pdp-block chapter"
                        ref={(el) => (blockRefs.current[i + 1] = el)}
                    >
                        <div className="block-inner chapter-copy">
                            <MarkerPlate
                                index={i + 1}
                                label={scenes[i + 1].marker}
                                innerRef={registerMarker(`block-${i + 1}`)}
                            />
                            <h2 className="chapter-title">{chapter.title}</h2>
                            <p className="chapter-body">{chapter.body}</p>
                            {chapter.note && <p className="chapter-note">{chapter.note}</p>}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
