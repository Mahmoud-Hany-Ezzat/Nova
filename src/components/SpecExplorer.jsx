"use client";

import { useState } from "react";
import { specs } from "../product";

// Pixels per millimetre of stack height in the sole diagram.
const K = 2.4;
const GROUND = 200;
const HEEL_TOP = GROUND - 38 * K;
const FORE_TOP = GROUND - 32 * K;

const label = (spec, units) => spec.value ?? (units === "metric" ? spec.metric : spec.imperial);
const byId = Object.fromEntries(specs.map((s) => [s.id, s]));

// A side profile of the sole, drawn to scale: hovering or choosing a spec
// lights up the part it measures.
function SoleDiagram({ active, units }) {
    const on = (part) => (active === part || active === "shoe" ? " is-on" : "");
    return (
        <svg
            className={`sole-diagram${active ? " has-active" : ""}`}
            viewBox="0 0 640 240"
            role="img"
            aria-label={`Side profile of the sole, drawn to scale: ${label(byId.heel, units)} at the heel, ${label(byId.forefoot, units)} at the forefoot, a ${label(byId.drop, units)} drop.`}
        >
            <line className="ground" x1="20" y1={GROUND} x2="620" y2={GROUND} />

            <path
                className={`part upper${on("upper")}`}
                d={`M74 ${HEEL_TOP + 3} Q58 76 80 42 Q118 56 160 50 L206 30 Q236 40 262 62 Q330 84 400 ${FORE_TOP - 20} Q470 ${FORE_TOP - 10} 500 146`}
            />
            <path
                className={`part midsole${on("midsole")}`}
                d={`M70 192 Q70 ${GROUND} 80 ${GROUND} L420 ${GROUND} Q470 198 500 180 Q512 170 508 158 L496 146 Q470 128 400 ${FORE_TOP} L120 ${HEEL_TOP} Q80 ${HEEL_TOP - 1} 72 116 Z`}
            />
            <g className={`part outsole${on("outsole")}`}>
                <path d={`M84 ${GROUND - 3} L190 ${GROUND - 3}`} />
                <path d={`M300 ${GROUND - 3} L428 ${GROUND - 3} Q462 195 488 183`} />
            </g>

            <g className={`dim${on("heel")}`}>
                <line className="guide" x1="40" y1={HEEL_TOP} x2="72" y2={HEEL_TOP} />
                <line x1="48" y1={GROUND} x2="48" y2={HEEL_TOP} />
                <line x1="42" y1={GROUND} x2="54" y2={GROUND} />
                <line x1="42" y1={HEEL_TOP} x2="54" y2={HEEL_TOP} />
                <text x="48" y={GROUND + 26} textAnchor="middle">
                    {label(byId.heel, units)}
                </text>
            </g>

            <g className={`dim${on("forefoot")}`}>
                <line className="guide" x1="400" y1={FORE_TOP} x2="552" y2={FORE_TOP} />
                <line x1="545" y1={GROUND} x2="545" y2={FORE_TOP} />
                <line x1="539" y1={GROUND} x2="551" y2={GROUND} />
                <line x1="539" y1={FORE_TOP} x2="551" y2={FORE_TOP} />
                <text x="553" y={(GROUND + FORE_TOP) / 2 + 5}>{label(byId.forefoot, units)}</text>
            </g>

            <g className={`dim${on("drop")}`}>
                <line className="guide" x1="120" y1={HEEL_TOP} x2="582" y2={HEEL_TOP} />
                <line x1="575" y1={HEEL_TOP} x2="575" y2={FORE_TOP} />
                <line x1="569" y1={HEEL_TOP} x2="581" y2={HEEL_TOP} />
                <line x1="569" y1={FORE_TOP} x2="581" y2={FORE_TOP} />
                <text x="575" y={HEEL_TOP - 12} textAnchor="middle">
                    {label(byId.drop, units)} drop
                </text>
            </g>
        </svg>
    );
}

export function SpecExplorer() {
    const [units, setUnits] = useState("metric");
    const [hovered, setHovered] = useState(null);
    const [chosen, setChosen] = useState(null);
    const activeId = hovered ?? chosen;
    const active = activeId ? byId[activeId].part : null;

    return (
        <div className="spec-explorer">
            <div className="spec-figure">
                <div className="units" role="group" aria-label="Units">
                    {[
                        ["metric", "mm · g"],
                        ["imperial", "in · oz"],
                    ].map(([id, text]) => (
                        <button key={id} type="button" aria-pressed={units === id} onClick={() => setUnits(id)}>
                            {text}
                        </button>
                    ))}
                </div>
                <SoleDiagram active={active} units={units} />
                <p className="spec-caption" aria-live="polite">
                    {activeId ? (
                        <>
                            <strong>{byId[activeId].term}</strong> {label(byId[activeId], units)}
                            {byId[activeId].note ? `, ${byId[activeId].note}` : ""}
                        </>
                    ) : (
                        "Choose a spec to find it on the sole."
                    )}
                </p>
            </div>

            <ul className="spec-list" onPointerLeave={() => setHovered(null)}>
                {specs.map((spec) => (
                    <li key={spec.id}>
                        <button
                            type="button"
                            aria-pressed={chosen === spec.id}
                            onPointerEnter={() => setHovered(spec.id)}
                            onFocus={() => setHovered(spec.id)}
                            onBlur={() => setHovered(null)}
                            onClick={() => setChosen(chosen === spec.id ? null : spec.id)}
                        >
                            <span className="spec-term">{spec.term}</span>
                            <span className="spec-value">{label(spec, units)}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
