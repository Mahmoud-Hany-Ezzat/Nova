import BottomImage from "../assets/bottom.jpg";
import DarkImage from "../assets/dark.jpg";
import LightImage from "../assets/light.jpg";
import SideImage from "../assets/side.jpg";
import { faqs } from "../product";
import { DetailGallery } from "./DetailGallery";
import { SpecExplorer } from "./SpecExplorer";

const details = [
    {
        image: LightImage,
        alt: "Nova from the side on a warm orange studio set",
        caption: "Profile",
        note: "The lateral side on a warm studio set.",
    },
    {
        image: SideImage,
        alt: "Nova up close from the front quarter, showing the laces, mesh toe and N logo",
        caption: "Close-up",
        note: "The laces, the mesh toe and the stitched N.",
    },
    {
        image: BottomImage,
        alt: "Nova seen from below, showing the outsole tread",
        caption: "Outsole",
        note: "The tread pattern underfoot.",
    },
    {
        image: DarkImage,
        alt: "Nova from the side under a single spotlight on a dark set",
        caption: "Low light",
        note: "The same side view under a single spotlight.",
    },
];

export function Specs() {
    return (
        <section id="specs" className="section specs">
            <header className="section-head section-head-center">
                <h2 className="section-title">Specifications</h2>
                <p className="section-lede">
                    Measured on a US Men&apos;s 9 and drawn to scale. Figures describe the concept.
                </p>
            </header>
            <SpecExplorer />
        </section>
    );
}

export function Details() {
    return (
        <section id="details" className="section details">
            <header className="section-head section-head-center">
                <h2 className="section-title">Details</h2>
                <p className="section-lede">Four views of the concept. Use the arrows or pick a view.</p>
            </header>
            <DetailGallery views={details} />
        </section>
    );
}

export function Faq() {
    return (
        <section id="faq" className="section faq">
            <header className="section-head section-head-center">
                <h2 className="section-title">Questions</h2>
                <p className="section-lede">About the concept, the fit and what Nova is for.</p>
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
            <h2 className="launch-title">Be first to hear if Nova is made</h2>
            <p className="launch-body">
                Nova is a concept and not on sale. Send your colour and size, and you will hear first if it goes into
                production.
            </p>
            <a className="launch-cta" href="#overview">
                Choose colour and size
                <svg viewBox="0 0 20 20" aria-hidden="true" fill="none">
                    <path d="M4 10h11M11 5.5 15.5 10 11 14.5" />
                </svg>
            </a>
        </section>
    );
}
