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

// A transparent canvas: the page's flat sleeve colour is the backdrop, so
// the shoe sits on the same printed ground as the type.
export function Experience({ progressRef, spinRef, tint, active = true }) {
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
                {/* Flat studio daylight, warm from the front, like a sleeve photo. */}
                <hemisphereLight intensity={1.4} color="#fff8ee" groundColor="#c9a184" />
                <directionalLight ref={keyLightRef} position={[3, 5, 4]} intensity={1.9} color="#fff4e6" />
                <directionalLight ref={rimLightRef} position={[-4, 2, -3]} intensity={1} color="#ffffff" />
                <Model progressRef={progressRef} spinRef={spinRef} tint={tint} scale={0.006} position={[0, 0, 0]} />
                <ContactShadows
                    position={[0, -0.72, 0]}
                    opacity={0.38}
                    scale={7}
                    blur={2.4}
                    far={2.2}
                    color="#3a1f16"
                    resolution={isMobile ? 256 : 512}
                />
            </Suspense>
            <CameraRig
                progressRef={progressRef}
                keyLightRef={keyLightRef}
                rimLightRef={rimLightRef}
                distanceScale={isMobile ? 1.15 : 1}
            />
        </Canvas>
    );
}
