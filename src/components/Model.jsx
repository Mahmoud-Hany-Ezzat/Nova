import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Center, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";

const MODEL_URL = "/sneaker-optimized.glb?v=2";
const dracoLoader = new DRACOLoader().setDecoderPath("/draco/");
const configureGLTFLoader = (loader) => loader.setDRACOLoader(dracoLoader);

// Fetch the decoder alongside the model so Draco initialisation does not add
// another round trip after the GLB arrives.
dracoLoader.preload();

const { damp } = THREE.MathUtils;
// Three-quarter profile, toe pointing right, at the start of the story.
const BASE_YAW = -Math.PI / 2 + 0.2;
const PARTS = [
    ["sole", "Shoe_set_02_Sole_0", "Sole"],
    ["outer", "Shoe_set_02_Outer_0", "Outer"],
    ["laces", "Shoe_set_02_Laces_0", "Laces"],
    ["inner", "Shoe_set_02_Inner_0", "Inner"],
];

// How quickly a flick loses speed, and how quickly the shoe settles back to
// the chapter's view once it stops.
const SPIN_FRICTION = 3.2;
const SPIN_RETURN = 1.6;
const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// The camera tells the story (see CameraRig). The shoe reacts: an idle bob, a
// scroll-linked turn, a small pointer tilt, a smooth colour change when the
// colorway changes, and the visitor's own spin (spinRef, written by the
// stage's drag and arrow-key handlers).
export function Model({ progressRef, spinRef, focusRef, tint, scale = 0.0024, ...props }) {
    const { nodes, materials } = useGLTF(MODEL_URL, false, true, configureGLTFLoader);
    const modelRef = useRef();
    const targetColors = useMemo(
        () => Object.fromEntries(PARTS.map(([key]) => [key, new THREE.Color(tint[key])])),
        [tint],
    );

    useFrame(({ clock, pointer }, delta) => {
        const model = modelRef.current;
        if (!model) return;
        const progress = progressRef?.current ?? 0;
        const t = clock.elapsedTime;

        // A released flick coasts, slows, then eases back the short way round.
        const spin = spinRef?.current;
        if (spin && !spin.dragging) {
            if (Math.abs(spin.velocity) > 0.05) {
                spin.yaw += spin.velocity * delta;
                spin.velocity *= Math.exp(-SPIN_FRICTION * delta);
            } else {
                spin.velocity = 0;
                // Drop whole turns first (moving the shoe by the same amount,
                // so nothing jumps), then settle the remainder.
                const wrapped = wrapAngle(spin.yaw);
                model.rotation.y += wrapped - spin.yaw;
                spin.yaw = damp(wrapped, 0, SPIN_RETURN, delta);
            }
            spin.pitch = damp(spin.pitch, 0, SPIN_RETURN, delta);
        }
        const yaw = spin?.yaw ?? 0;
        const pitch = spin?.pitch ?? 0;
        const hover = spin?.dragging ? 0 : 1;

        // A part view holds the shoe at its resting turn so the camera can
        // find the part; otherwise the shoe turns with the scroll.
        const focused = Boolean(focusRef?.current);
        const turn = focused ? 0 : progress * Math.PI * 1.15;
        const targetY = BASE_YAW + turn + yaw + hover * (pointer.x * 0.14 + Math.sin(t * 0.45) * 0.03);
        // While the visitor holds the shoe it follows the finger without lag.
        model.rotation.y = spin?.dragging ? targetY : damp(model.rotation.y, targetY, 6, delta);
        model.rotation.x = damp(model.rotation.x, (focused ? 0 : Math.sin(progress * Math.PI) * 0.12) + pitch - hover * pointer.y * 0.08, 6, delta);
        model.rotation.z = damp(model.rotation.z, Math.sin(t * 0.55) * 0.015, 2.4, delta);
        model.position.y = damp(model.position.y, (props.position?.[1] ?? 0) + Math.sin(t * 0.8) * 0.02, 4, delta);

        // Lerp the material tints in linear colour space so the switch fades.
        const k = 1 - Math.exp(-6 * delta);
        for (const [key, , materialName] of PARTS) {
            materials[materialName].color.lerp(targetColors[key], k);
        }
    });

    return (
        <group {...props} scale={scale} dispose={null} ref={modelRef}>
            {/* Apply the file's Z-up -> Y-up node rotation and centre the shoe
                on its own origin so it turns in place. */}
            <Center>
                <group rotation={[-Math.PI / 2, 0, 0]}>
                    {PARTS.map(([key, nodeName, materialName]) => (
                        <mesh
                            key={key}
                            geometry={nodes[nodeName].geometry}
                            material={materials[materialName]}
                            castShadow
                            receiveShadow
                        />
                    ))}
                </group>
            </Center>
        </group>
    );
}

// Start loading as soon as this module is imported.
useGLTF.preload(MODEL_URL, false, true, configureGLTFLoader);
