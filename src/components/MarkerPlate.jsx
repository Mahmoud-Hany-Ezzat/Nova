// A km-marker plate mounted on the course line. Its data-state (ahead,
// active, passed) is set from the scroll position by ProductExperience; a
// passed plate shows a split tick.
export function MarkerPlate({ index, label, innerRef }) {
    return (
        <span
            className="plate plate-post"
            data-marker={index}
            data-state={index === 0 ? "active" : "ahead"}
            ref={innerRef}
        >
            <svg className="plate-tick" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2 6.5 4.8 9.2 10 3" />
            </svg>
            {label}
        </span>
    );
}
