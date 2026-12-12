// The chapters. Each waypoint is a chapter in the scroll and a camera view of
// the part of the shoe its chapter describes. `progress` is where along the
// info column (0-1) the chapter sits; CameraRig interpolates between
// consecutive waypoints. The shoe is the hero, so the views crop tight.

export const scenes = [
    {
        id: "overview",
        label: "overview",
        progress: 0,
        camera: { position: [-0.5, 0.45, 4.3], target: [-0.45, -0.02, 0] },
        light: { keyIntensity: 1.9, rimIntensity: 1 },
        fov: 40,
    },
    {
        id: "upper",
        label: "upper",
        progress: 1 / 3,
        camera: { position: [3.2, 1.6, 3.4], target: [-0.3, 0.1, 0] },
        light: { keyIntensity: 1.8, rimIntensity: 1.3 },
        fov: 36,
    },
    {
        id: "midsole",
        label: "midsole",
        progress: 2 / 3,
        camera: { position: [1.2, -0.45, 3.7], target: [-0.25, -0.3, 0] },
        light: { keyIntensity: 2, rimIntensity: 0.9 },
        fov: 38,
    },
    {
        id: "fit",
        label: "fit",
        progress: 1,
        camera: { position: [-2.3, 1.3, 5.4], target: [0, -0.08, 0] },
        light: { keyIntensity: 1.9, rimIntensity: 1.2 },
        fov: 40,
    },
];

// Part views for the part tiles. Each is framed with the shoe held at its
// resting turn (toe to the right), so the camera alone finds the part.
export const parts = [
    {
        id: "upper",
        label: "upper",
        camera: { position: [1.4, 2.5, 2.6], target: [0.05, 0.15, 0] },
        fov: 34,
    },
    {
        id: "midsole",
        label: "midsole",
        camera: { position: [0.6, -0.5, 3], target: [0, -0.38, 0] },
        fov: 34,
    },
    {
        id: "heel",
        label: "heel",
        camera: { position: [-3.4, 0.5, 1.6], target: [-0.7, -0.1, 0] },
        fov: 34,
    },
    {
        id: "outsole",
        label: "outsole",
        camera: { position: [0.3, -2.9, 1.9], target: [0, -0.5, 0] },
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
