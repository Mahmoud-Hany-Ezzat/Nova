import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getSceneSegment, lerp } from "./scenes";

const { damp } = THREE.MathUtils;
// Ease through each waypoint so moves start and settle gently.
const smoothstep = (t) => t * t * (3 - 2 * t);
const CHASE = 3.2;

export function CameraRig({ progressRef, keyLightRef, rimLightRef, distanceScale = 1 }) {
    const targetPos = useRef(new THREE.Vector3());
    const targetLookAt = useRef(new THREE.Vector3());
    const lookAt = useRef(new THREE.Vector3(0, 0.2, 0));
    const offset = useRef(new THREE.Vector3());
    const prevProgress = useRef(0);
    const roll = useRef(0);

    useFrame(({ camera, clock }, delta) => {
        const progress = progressRef.current ?? 0;
        const { a, b, t } = getSceneSegment(progress);
        const e = smoothstep(t);
        const mix = (from, to) => lerp(from, to, e);

        targetLookAt.current.set(
            mix(a.camera.target[0], b.camera.target[0]),
            mix(a.camera.target[1], b.camera.target[1]),
            mix(a.camera.target[2], b.camera.target[2]),
        );
        // Scale the distance from the look-at point (not the raw position) so
        // narrow viewports pull back without shifting the framing.
        offset.current
            .set(
                mix(a.camera.position[0], b.camera.position[0]),
                mix(a.camera.position[1], b.camera.position[1]),
                mix(a.camera.position[2], b.camera.position[2]),
            )
            .sub(targetLookAt.current)
            .multiplyScalar(distanceScale);
        targetPos.current.copy(targetLookAt.current).add(offset.current);

        // A slow idle drift so the stage never looks frozen.
        const time = clock.elapsedTime;
        targetPos.current.x += Math.sin(time * 0.35) * 0.04;
        targetPos.current.y += Math.cos(time * 0.27) * 0.03;

        camera.position.x = damp(camera.position.x, targetPos.current.x, CHASE, delta);
        camera.position.y = damp(camera.position.y, targetPos.current.y, CHASE, delta);
        camera.position.z = damp(camera.position.z, targetPos.current.z, CHASE, delta);
        lookAt.current.x = damp(lookAt.current.x, targetLookAt.current.x, CHASE, delta);
        lookAt.current.y = damp(lookAt.current.y, targetLookAt.current.y, CHASE, delta);
        lookAt.current.z = damp(lookAt.current.z, targetLookAt.current.z, CHASE, delta);
        camera.lookAt(lookAt.current);

        // Fast scrolling banks the camera slightly, then it levels out.
        const velocity = delta > 0 ? (progress - prevProgress.current) / delta : 0;
        prevProgress.current = progress;
        roll.current = damp(roll.current, THREE.MathUtils.clamp(velocity * -2.5, -0.08, 0.08), 4.5, delta);
        camera.rotateZ(roll.current);

        camera.fov = damp(camera.fov, mix(a.fov, b.fov), CHASE, delta);
        camera.updateProjectionMatrix();

        if (keyLightRef.current) {
            keyLightRef.current.intensity = damp(
                keyLightRef.current.intensity,
                mix(a.light.keyIntensity, b.light.keyIntensity),
                CHASE,
                delta,
            );
        }
        if (rimLightRef.current) {
            rimLightRef.current.intensity = damp(
                rimLightRef.current.intensity,
                mix(a.light.rimIntensity, b.light.rimIntensity),
                CHASE,
                delta,
            );
        }
    });

    return null;
}
