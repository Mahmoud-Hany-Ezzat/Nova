"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { chapters, colorways } from "../product";
import { clamp01, parts, scenes } from "../experience/scenes";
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
// Radians of turn per pixel dragged, and per arrow-key press.
const DRAG_SPEED = 0.011;
const KEY_TURN = 0.45;
// How far the visitor scrolls (in progress, 0-1) before a part view lets go.
const FOCUS_RELEASE = 0.06;

export function ProductExperience() {
    const [colorway, setColorway] = useState(colorways[0]);
    const [sceneActive, setSceneActive] = useState(true);
    const [activePart, setActivePart] = useState(null);
    const sectionRef = useRef(null);
    const blockRefs = useRef([]);
    const trackRefs = useRef([]);
    const progressRef = useRef(0);
    const spinRef = useRef({ yaw: 0, pitch: 0, velocity: 0, dragging: false });
    const focusRef = useRef(null); // the part view a tile asked for
    const focusAtRef = useRef(0); // scroll progress when it asked

    // The accent belongs to the colorway, like a phone's theme colour: every
    // live state on the page follows it (see the [data-colorway] rules).
    useEffect(() => {
        document.documentElement.dataset.colorway = colorway.id;
    }, [colorway]);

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
            const index = Math.round(progress * last);
            if (index !== activeIndex) {
                activeIndex = index;
                trackRefs.current.forEach((track, i) => {
                    if (track) track.toggleAttribute("aria-current", i === index);
                });
            }
        };

        // Progress follows whichever block is crossing the reading line, so
        // the camera lands on a chapter's waypoint exactly when that chapter
        // is centred, whatever the blocks' heights.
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
            // Scrolling on hands the camera back to the chapters.
            if (focusRef.current && Math.abs(target - focusAtRef.current) > FOCUS_RELEASE) {
                focusRef.current = null;
                setActivePart(null);
            }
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

    // Drag to spin. Horizontal drags turn the shoe; vertical ones still scroll
    // the page on touch screens (touch-action: pan-y on the stage).
    const drag = useRef(null);
    const onPointerDown = (e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { x: e.clientX, y: e.clientY, t: e.timeStamp };
        Object.assign(spinRef.current, { dragging: true, velocity: 0 });
    };
    const onPointerMove = (e) => {
        const d = drag.current;
        if (!d) return;
        const dx = e.clientX - d.x;
        const dy = e.clientY - d.y;
        const dt = Math.max((e.timeStamp - d.t) / 1000, 1 / 240);
        const spin = spinRef.current;
        spin.yaw += dx * DRAG_SPEED;
        spin.pitch = Math.max(-0.35, Math.min(0.35, spin.pitch + dy * DRAG_SPEED * 0.5));
        // Smooth the release speed so a jittery last frame does not decide it.
        spin.velocity = spin.velocity * 0.6 + ((dx * DRAG_SPEED) / dt) * 0.4;
        drag.current = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    };
    const endDrag = () => {
        if (!drag.current) return;
        drag.current = null;
        const spin = spinRef.current;
        spin.velocity = Math.max(-14, Math.min(14, spin.velocity));
        spin.dragging = false;
    };
    const onKeyDown = (e) => {
        const step = { ArrowLeft: -KEY_TURN, ArrowRight: KEY_TURN }[e.key];
        if (!step) return;
        e.preventDefault();
        spinRef.current.velocity += step * 4;
    };

    const selectPart = (part) => {
        if (activePart === part.id) {
            focusRef.current = null;
            setActivePart(null);
            return;
        }
        focusRef.current = part;
        focusAtRef.current = progressRef.current;
        spinRef.current.velocity = 0; // let any spin settle back to rest
        setActivePart(part.id);
    };

    // Tiles tilt toward the finger while pressed.
    const tiltTile = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        e.currentTarget.style.setProperty("--tilt-x", `${(-y * 14).toFixed(1)}deg`);
        e.currentTarget.style.setProperty("--tilt-y", `${(x * 14).toFixed(1)}deg`);
    };
    const untiltTile = (e) => {
        e.currentTarget.style.removeProperty("--tilt-x");
        e.currentTarget.style.removeProperty("--tilt-y");
    };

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

    return (
        <section id="overview" className="pdp" ref={sectionRef} aria-label="Nova product details">
            <div className="pdp-stage">
                <div
                    className="stage-canvas"
                    tabIndex={0}
                    role="img"
                    aria-label={`3D view of Nova in ${colorway.name}. Drag, or use the left and right arrow keys, to turn it.`}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={endDrag}
                    onPointerCancel={endDrag}
                    onKeyDown={onKeyDown}
                >
                    <SceneErrorBoundary>
                        <Experience
                            progressRef={progressRef}
                            spinRef={spinRef}
                            focusRef={focusRef}
                            tint={colorway.tint}
                            active={sceneActive}
                        />
                    </SceneErrorBoundary>
                </div>

                <h1 className="cover-title">Nova</h1>
                <p className="stage-hint" aria-hidden="true">
                    Drag the shoe to turn it, or pick a part
                </p>

                <nav className="pivot" aria-label="Chapters">
                    <ol>
                        {scenes.map((scene, i) => (
                            <li key={scene.id}>
                                <button
                                    type="button"
                                    ref={(el) => (trackRefs.current[i] = el)}
                                    aria-current={i === 0 ? "true" : undefined}
                                    onClick={() => goTo(i)}
                                >
                                    {scene.label}
                                </button>
                            </li>
                        ))}
                    </ol>
                </nav>

                <div className="part-tiles" role="group" aria-label="Look closer at a part">
                    {parts.map((part) => (
                        <button
                            key={part.id}
                            type="button"
                            className="tile part-tile"
                            aria-pressed={activePart === part.id}
                            onClick={() => selectPart(part)}
                            onPointerDown={tiltTile}
                            onPointerUp={untiltTile}
                            onPointerLeave={untiltTile}
                        >
                            {part.label}
                        </button>
                    ))}
                </div>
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
                        <div className="chapter-copy">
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
