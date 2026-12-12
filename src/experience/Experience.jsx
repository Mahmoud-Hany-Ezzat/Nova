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

// A transparent canvas over the page's black ground: no floor, no fog, the
// shoe lit like a product shot and grounded only by its contact shadow.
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
                {/* Neutral studio light: a soft key, and a strong rim that
                    separates the shoe's edge from the black ground. */}
                <hemisphereLight intensity={1.1} color="#ffffff" groundColor="#3a3a3a" />
                <directionalLight ref={keyLightRef} position={[3, 5, 4]} intensity={1.9} color="#ffffff" />
                <directionalLight ref={rimLightRef} position={[-4, 2.5, -3]} intensity={1.6} color="#ffffff" />
                <Model progressRef={progressRef} spinRef={spinRef} focusRef={focusRef} tint={tint} scale={0.006} position={[0, 0, 0]} />
                <ContactShadows
                    position={[0, -0.72, 0]}
                    opacity={0.7}
                    scale={7}
                    blur={2.4}
                    far={2.2}
                    color="#000000"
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
