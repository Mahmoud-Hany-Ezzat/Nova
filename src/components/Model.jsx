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

// The camera tells the story (see CameraRig). The shoe only reacts: an idle
// bob, a scroll-linked turn, a small pointer tilt, and a smooth colour change
// when the colorway changes.
export function Model({ progressRef, tint, scale = 0.0024, ...props }) {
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

        const turn = progress * Math.PI * 1.15;
        model.rotation.y = damp(model.rotation.y, BASE_YAW + turn + pointer.x * 0.14 + Math.sin(t * 0.45) * 0.03, 2.4, delta);
        model.rotation.x = damp(model.rotation.x, Math.sin(progress * Math.PI) * 0.12 - pointer.y * 0.08, 2.4, delta);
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
