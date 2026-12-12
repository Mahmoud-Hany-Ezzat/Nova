import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { Model } from "../components/Model";
import { CameraRig } from "./CameraRig";

function useIsMobile() {
    const [isMobile, setIsMobile] = useState(() => window.matchMedia("(max-width: 899px)").matches);
    useEffect(() => {
        const mq = window.matchMedia("(max-width: 899px)");
        const onChange = (e) => setIsMobile(e.matches);
        mq.addEventListener("change", onChange);
        return () => mq.removeEventListener("change", onChange);
    }, []);
    return isMobile;
}

// A transparent canvas over the page's pale studio ground: no floor, no fog,
// the shoe lit like a product shot and grounded by a soft contact shadow.
export function Experience({ progressRef, spinRef, focusRef, tint, active = true }) {
    const keyLightRef = useRef();
    const rimLightRef = useRef();
    const isMobile = useIsMobile();

    return (
        <Canvas
            frameloop={active ? "always" : "never"}
            dpr={isMobile ? [1, 1.5] : [1, 1.75]}
            camera={{ position: [-0.5, 0.45, 4.3], fov: 40 }}
            gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        >
            <Suspense fallback={null}>
                {/* Soft studio light: a broad sky fill, a key from the front right
                    and a rim that keeps the white upper off the pale ground. */}
                <hemisphereLight intensity={1.3} color="#ffffff" groundColor="#b8b2a8" />
                <directionalLight ref={keyLightRef} position={[3, 5, 4]} intensity={1.9} color="#ffffff" />
                <directionalLight ref={rimLightRef} position={[-4, 2.5, -3]} intensity={1.2} color="#ffffff" />
                <Model progressRef={progressRef} spinRef={spinRef} focusRef={focusRef} tint={tint} scale={0.006} position={[0, 0, 0]} />
                <ContactShadows
                    position={[0, -0.72, 0]}
                    opacity={0.42}
                    scale={7}
                    blur={2.4}
                    far={2.2}
                    color="#3a332b"
                    resolution={isMobile ? 256 : 512}
                />
            </Suspense>
            <CameraRig
                progressRef={progressRef}
                focusRef={focusRef}
                keyLightRef={keyLightRef}
                rimLightRef={rimLightRef}
                distanceScale={isMobile ? 1.15 : 1}
            />
        </Canvas>
    );
}
