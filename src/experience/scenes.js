// The course. Each waypoint is a km marker on the route and a camera view
// of the part of the shoe its chapter describes. `progress` is where along
// the info column (0-1) the chapter sits; CameraRig interpolates between
// consecutive waypoints. Cameras stay above the road plane (y = ROAD_Y).

export const ROAD_Y = -0.74;

export const scenes = [
    {
        id: "overview",
        marker: "Start",
        label: "Overview",
        progress: 0,
        camera: { position: [-0.35, 1.75, 6.6], target: [-0.35, -0.15, 0] },
        light: { keyIntensity: 2.4, rimIntensity: 1.2 },
        fov: 40,
    },
    {
        id: "upper",
        marker: "KM 14",
        label: "Upper",
        progress: 1 / 3,
        camera: { position: [3.5, 2.1, 3.8], target: [-0.3, 0, 0] },
        light: { keyIntensity: 2.2, rimIntensity: 1.5 },
        fov: 36,
    },
    {
        id: "midsole",
        marker: "KM 28",
        label: "Midsole",
        progress: 2 / 3,
        camera: { position: [1.3, -0.42, 4.1], target: [-0.25, -0.32, 0] },
        light: { keyIntensity: 2.5, rimIntensity: 1.1 },
        fov: 38,
    },
    {
        id: "fit",
        marker: "Finish",
        label: "Fit",
        progress: 1,
        camera: { position: [-2.5, 1.9, 6.3], target: [0, -0.12, 0] },
        light: { keyIntensity: 2.4, rimIntensity: 1.4 },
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
