"use client";

import { useEffect, useRef, useState } from "react";
import { colorways, product, quickSpecs, sizes } from "../product";

const CONTACT = "hello@nova-concept.dev";

export function BuyBox({ colorway, onColorwayChange }) {
    const [size, setSize] = useState(null);
    const [error, setError] = useState(false);
    const [notice, setNotice] = useState(false);
    const [barVisible, setBarVisible] = useState(false);
    const ctaRef = useRef(null);
    const sizeRef = useRef(null);

    // The sticky bar shows only once the main button has scrolled away above.
    useEffect(() => {
        const cta = ctaRef.current;
        if (!cta) return undefined;
        let frame = 0;
        const check = () => {
            frame = 0;
            setBarVisible(cta.getBoundingClientRect().bottom < 0);
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(check);
        };
        check();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    useEffect(() => {
        if (!notice) return undefined;
        const id = window.setTimeout(() => setNotice(false), 6000);
        return () => window.clearTimeout(id);
    }, [notice]);

    const requestUpdates = () => {
        if (!size) {
            setError(true);
            sizeRef.current?.scrollIntoView({ block: "center" });
            sizeRef.current?.querySelector("input")?.focus({ preventScroll: true });
            return;
        }
        const subject = encodeURIComponent(`Nova ${colorway.name}, US M ${size}: launch updates`);
        const body = encodeURIComponent(
            `Please let me know if Nova launches in ${colorway.name}, US M ${size}.`,
        );
        setNotice(true);
        window.location.assign(`mailto:${CONTACT}?subject=${subject}&body=${body}`);
    };

    return (
        <div className="buy">
            <p className="buy-meta">
                <span className="buy-price">{product.price}</span>
                <span>Concept price for a {product.category.toLowerCase()} shoe</span>
            </p>
            <p className="buy-summary">{product.summary}</p>

            <fieldset className="option">
                <legend>
                    Colour <span className="option-value">{colorway.name}</span>
                </legend>
                <div className="swatches">
                    {colorways.map((item) => (
                        <label key={item.id} className="swatch">
                            <input
                                type="radio"
                                name="colorway"
                                value={item.id}
                                aria-label={item.name}
                                checked={item.id === colorway.id}
                                onChange={() => onColorwayChange(item)}
                            />
                            <span className="swatch-tile">
                                <span className="swatch-chip" style={{ background: item.swatch }} aria-hidden="true" />
                                {item.name}
                            </span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <fieldset className="option" ref={sizeRef} aria-describedby={error ? "size-error" : undefined}>
                <legend>
                    Size <span className="option-value">US Men&apos;s</span>
                </legend>
                <div className="sizes">
                    {sizes.map((value) => (
                        <label key={value} className="size">
                            <input
                                type="radio"
                                name="size"
                                value={value}
                                checked={size === value}
                                onChange={() => {
                                    setSize(value);
                                    setError(false);
                                }}
                            />
                            <span>{value}</span>
                        </label>
                    ))}
                </div>
                {error && (
                    <p id="size-error" className="option-error" role="alert">
                        Choose a size first.
                    </p>
                )}
            </fieldset>

            <button type="button" className="buy-cta" ref={ctaRef} onClick={requestUpdates}>
                Notify me at launch
                <svg viewBox="0 0 20 20" aria-hidden="true" fill="none">
                    <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
                </svg>
            </button>
            <p className="buy-fine">Opens an email draft. Nothing is charged; Nova is not on sale.</p>

            <dl className="quick-specs">
                {quickSpecs.map((spec) => (
                    <div key={spec.label}>
                        <dt>{spec.label}</dt>
                        <dd>{spec.value}</dd>
                    </div>
                ))}
            </dl>

            <div className="buy-bar" data-visible={barVisible} aria-hidden={!barVisible} inert={!barVisible}>
                <div className="buy-bar-item">
                    <span className="buy-bar-name">Nova</span>
                    <span className="buy-bar-meta">
                        {colorway.name}
                        {size ? `, US M ${size}` : ""}
                    </span>
                </div>
                <span className="buy-bar-price">{product.price}</span>
                <button type="button" className="buy-bar-cta" onClick={requestUpdates}>
                    Notify me
                </button>
            </div>

            {notice && (
                <div className="toast" role="status">
                    <span>
                        <strong>Email draft opened.</strong> Check your mail app and press send.
                    </span>
                    <button type="button" aria-label="Dismiss" onClick={() => setNotice(false)}>
                        <svg viewBox="0 0 16 16" aria-hidden="true" fill="none">
                            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
                        </svg>
                    </button>
                </div>
            )}
        </div>
    );
}
