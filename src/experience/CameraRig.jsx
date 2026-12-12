import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getSceneSegment, lerp } from "./scenes";

const { damp } = THREE.MathUtils;
// Ease through each waypoint so moves start and settle gently.
const smoothstep = (t) => t * t * (3 - 2 * t);
const CHASE = 3.2;

export function CameraRig({ progressRef, focusRef, keyLightRef, rimLightRef, distanceScale = 1 }) {
    const targetPos = useRef(new THREE.Vector3());
    const targetLookAt = useRef(new THREE.Vector3());
    const lookAt = useRef(new THREE.Vector3(0, 0.2, 0));
    const offset = useRef(new THREE.Vector3());
    const prevProgress = useRef(0);
    const roll = useRef(0);

    useFrame(({ camera, clock }, delta) => {
        const progress = progressRef.current ?? 0;
        const { a, b, t } = getSceneSegment(progress);
        // A part tile overrides the scroll view: both ends of the segment
        // become that part's view, so the same chase flies the camera there.
        const part = focusRef?.current;
        const view = (s) => part ?? s;
        const e = part ? 0 : smoothstep(t);
        const mix = (from, to) => lerp(from, to, e);
        const va = view(a);
        const vb = view(b);

        targetLookAt.current.set(
            mix(va.camera.target[0], vb.camera.target[0]),
            mix(va.camera.target[1], vb.camera.target[1]),
            mix(va.camera.target[2], vb.camera.target[2]),
        );
        // Scale the distance from the look-at point (not the raw position) so
        // narrow viewports pull back without shifting the framing.
        offset.current
            .set(
                mix(va.camera.position[0], vb.camera.position[0]),
                mix(va.camera.position[1], vb.camera.position[1]),
                mix(va.camera.position[2], vb.camera.position[2]),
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

        camera.fov = damp(camera.fov, mix(va.fov, vb.fov), CHASE, delta);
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
