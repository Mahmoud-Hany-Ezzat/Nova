// The tracklist. Each waypoint is a track on the sleeve and a camera view of
// the part of the shoe its chapter describes. `progress` is where along the
// info column (0-1) the chapter sits; CameraRig interpolates between
// consecutive waypoints. The shoe is the cover star, so the views crop tight.

export const scenes = [
    {
        id: "overview",
        label: "Nova",
        progress: 0,
        camera: { position: [-0.5, 0.45, 4.3], target: [-0.45, -0.02, 0] },
        light: { keyIntensity: 1.9, rimIntensity: 1 },
        fov: 40,
    },
    {
        id: "upper",
        label: "The upper",
        progress: 1 / 3,
        camera: { position: [3.2, 1.6, 3.4], target: [-0.3, 0.1, 0] },
        light: { keyIntensity: 1.8, rimIntensity: 1.3 },
        fov: 36,
    },
    {
        id: "midsole",
        label: "The midsole",
        progress: 2 / 3,
        camera: { position: [1.2, -0.45, 3.7], target: [-0.25, -0.3, 0] },
        light: { keyIntensity: 2, rimIntensity: 0.9 },
        fov: 38,
    },
    {
        id: "fit",
        label: "The fit",
        progress: 1,
        camera: { position: [-2.3, 1.3, 5.4], target: [0, -0.08, 0] },
        light: { keyIntensity: 1.9, rimIntensity: 1.2 },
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
