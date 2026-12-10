import { useMemo } from "react";
import * as THREE from "three";

const ROAD = "#2b2c29";
const PAINT_WHITE = "#e9e7df";
const PAINT_YELLOW = "#e8bf2e";

// A small tileable grain texture drawn once on a canvas: the aggregate in the
// asphalt. Cheaper than shipping a texture file, and it never needs to load.
function useAsphaltGrain() {
    return useMemo(() => {
        const size = 128;
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = size;
        const ctx = canvas.getContext("2d");
        const image = ctx.createImageData(size, size);
        for (let i = 0; i < image.data.length; i += 4) {
            const v = 120 + Math.random() * 110 + (Math.random() > 0.97 ? 60 : 0);
            image.data[i] = image.data[i + 1] = image.data[i + 2] = Math.min(255, v);
            image.data[i + 3] = 255;
        }
        ctx.putImageData(image, 0, 0);
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(60, 60);
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = 4;
        return texture;
    }, []);
}

function Stripe({ z, y, width, color, from = -20, to = 20 }) {
    return (
        <mesh rotation-x={-Math.PI / 2} position={[(from + to) / 2, y, z]}>
            <planeGeometry args={[to - from, width]} />
            <meshStandardMaterial color={color} roughness={0.7} />
        </mesh>
    );
}

// The road the shoe stands on: asphalt, the painted course line running
// along the shoe, and a dashed centre line further back.
export function Road({ y }) {
    const grain = useAsphaltGrain();
    const dashes = useMemo(() => Array.from({ length: 14 }, (_, i) => -20 + i * 3), []);

    return (
        <group>
            <mesh rotation-x={-Math.PI / 2} position={[0, y, 0]}>
                <planeGeometry args={[60, 60]} />
                <meshStandardMaterial color={ROAD} map={grain} roughness={0.95} />
            </mesh>
            <Stripe z={0.95} y={y + 0.002} width={0.1} color={PAINT_WHITE} />
            {dashes.map((x) => (
                <Stripe key={x} z={-1.7} y={y + 0.002} width={0.08} color={PAINT_YELLOW} from={x} to={x + 1.6} />
            ))}
        </group>
    );
}
