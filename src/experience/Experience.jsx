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

export function Experience({ progressRef, tint, active = true }) {
    const keyLightRef = useRef();
    const rimLightRef = useRef();
    const isMobile = useIsMobile();

    return (
        <Canvas
            frameloop={active ? "always" : "never"}
            shadows={!isMobile}
            dpr={isMobile ? [1, 1.5] : [1, 1.75]}
            camera={{ position: [0, 0.35, 6.4], fov: 40 }}
            gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        >
            <Suspense fallback={null}>
                <hemisphereLight intensity={1.1} color="#ffffff" groundColor="#b9b5aa" />
                <directionalLight
                    ref={keyLightRef}
                    position={[3, 5, 4]}
                    intensity={1.6}
                    castShadow={!isMobile}
                    shadow-mapSize={[1024, 1024]}
                />
                <directionalLight ref={rimLightRef} position={[-4, 2, -3]} intensity={0.9} color="#fff4e0" />
                <Model progressRef={progressRef} tint={tint} scale={0.006} position={[0, 0, 0]} />
                <ContactShadows
                    position={[0, -0.72, 0]}
                    opacity={0.28}
                    scale={7}
                    blur={2.6}
                    far={2.2}
                    color="#3a372f"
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
