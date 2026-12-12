import Image from "next/image";
import BottomImage from "../assets/bottom.jpg";
import DarkImage from "../assets/dark.jpg";
import LightImage from "../assets/light.jpg";
import SideImage from "../assets/side.jpg";
import { faqs, specs } from "../product";

const details = [
    { image: SideImage, alt: "Nova in profile, showing the knit upper and rocker shape", caption: "Profile", wide: true },
    { image: BottomImage, alt: "Nova outsole with rubber at the heel and forefoot", caption: "Outsole" },
    { image: LightImage, alt: "Nova three-quarter view against a warm studio backdrop", caption: "Three-quarter" },
    { image: DarkImage, alt: "Nova under a single spotlight on a dark set", caption: "Low light", wide: true },
];

export function Specs() {
    return (
        <section id="specs" className="section specs">
            <header className="section-head">
                <h2 className="section-title">Specifications</h2>
                <p className="section-lede">Measured on a US Men&apos;s 9. Figures describe the concept.</p>
            </header>
            <div className="spec-panel">
                <dl className="spec-table">
                    {specs.map(([term, value]) => (
                        <div key={term}>
                            <dt>{term}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}

export function Details() {
    return (
        <section id="details" className="section details">
            <header className="section-head">
                <h2 className="section-title">Details</h2>
                <p className="section-lede">Studio photography of the Nova sample.</p>
            </header>
            <div className="detail-grid">
                {details.map((item) => (
                    <figure key={item.caption} className={`detail${item.wide ? " detail-wide" : ""}`}>
                        <Image
                            src={item.image}
                            alt={item.alt}
                            placeholder="blur"
                            fill
                            sizes={item.wide ? "(max-width: 760px) 100vw, 60vw" : "(max-width: 760px) 100vw, 40vw"}
                        />
                        <figcaption className="detail-caption">{item.caption}</figcaption>
                    </figure>
                ))}
            </div>
        </section>
    );
}

export function Faq() {
    return (
        <section id="faq" className="section faq">
            <header className="section-head">
                <h2 className="section-title">Questions</h2>
            </header>
            <div className="faq-list">
                {faqs.map((item) => (
                    <details key={item.q}>
                        <summary>
                            {item.q}
                            <svg viewBox="0 0 18 18" aria-hidden="true" fill="none">
                                <path d="M9 2.5v13M2.5 9h13" />
                            </svg>
                        </summary>
                        <p>{item.a}</p>
                    </details>
                ))}
            </div>
        </section>
    );
}

export function Launch() {
    return (
        <section id="launch" className="section launch">
            <h2 className="launch-title">Hear when Nova is made</h2>
            <p className="launch-body">
                Nova is a concept and not on sale. Send your colour and size, and you will hear first if it goes into
                production.
            </p>
            <a className="tile launch-cta" href="#overview">
                Choose colour and size
                <svg viewBox="0 0 20 20" aria-hidden="true" fill="none">
                    <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
                </svg>
            </a>
        </section>
    );
}
