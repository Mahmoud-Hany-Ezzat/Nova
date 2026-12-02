// Camera waypoints for the product stage. Each one belongs to a chapter in
// the scrolling info column; `progress` is where along that column (0-1) the
// chapter sits. CameraRig interpolates between consecutive waypoints.

export const scenes = [
    {
        id: "overview",
        label: "Overview",
        progress: 0,
        camera: { position: [-0.35, 0.4, 7], target: [-0.35, 0.02, 0] },
        light: { keyIntensity: 1.6, rimIntensity: 0.9 },
        fov: 40,
    },
    {
        id: "upper",
        label: "Upper",
        progress: 1 / 3,
        camera: { position: [3.6, 1.45, 3.9], target: [-0.3, 0.1, 0] },
        light: { keyIntensity: 1.5, rimIntensity: 1.1 },
        fov: 36,
    },
    {
        id: "midsole",
        label: "Midsole",
        progress: 2 / 3,
        camera: { position: [1.1, -0.8, 4.2], target: [-0.25, -0.25, 0] },
        light: { keyIntensity: 1.7, rimIntensity: 0.8 },
        fov: 40,
    },
    {
        id: "fit",
        label: "Fit",
        progress: 1,
        camera: { position: [-2.4, 1.1, 6.6], target: [0, -0.05, 0] },
        light: { keyIntensity: 1.6, rimIntensity: 1 },
        fov: 40,
    },
];

export const clamp01 = (v) => Math.min(1, Math.max(0, v));

export function lerp(a, b, t) {
    return a + (b - a) * t;
}

// Given global progress (0-1), find which two waypoints we're between and
// the local t (0-1) for interpolating between them.
export function getSceneSegment(progress) {
    const p = clamp01(progress);
    for (let i = 0; i < scenes.length - 1; i++) {
        const a = scenes[i];
        const b = scenes[i + 1];
        if (p >= a.progress && p <= b.progress) {
            const span = b.progress - a.progress || 1;
            return { a, b, t: clamp01((p - a.progress) / span), index: i };
        }
    }
    const last = scenes[scenes.length - 1];
    return { a: last, b: last, t: 0, index: scenes.length - 1 };
}
