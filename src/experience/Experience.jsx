import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import { Model } from "../components/Model";
import { CameraRig } from "./CameraRig";
import { Road } from "./Road";
import { ROAD_Y } from "./scenes";

// Matches --asphalt in globals.css so the road fades into the page.
const ASPHALT = "#262724";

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
            dpr={isMobile ? [1, 1.5] : [1, 1.75]}
            camera={{ position: [-0.35, 1.75, 6.6], fov: 40 }}
            gl={{ antialias: true, powerPreference: "high-performance" }}
        >
            <color attach="background" args={[ASPHALT]} />
            <fog attach="fog" args={[ASPHALT, 7, 16]} />
            <Suspense fallback={null}>
                {/* Overcast daylight: a bright sky, light bounced off the road. */}
                <hemisphereLight intensity={1.3} color="#f4f2ec" groundColor="#4a4a45" />
                <directionalLight ref={keyLightRef} position={[3, 6, 4]} intensity={2.4} />
                <directionalLight ref={rimLightRef} position={[-4, 2.5, -3]} intensity={1.2} color="#ffe9cf" />
                <Model progressRef={progressRef} tint={tint} scale={0.006} position={[0, 0, 0]} />
                <Road y={ROAD_Y} />
                <ContactShadows
                    position={[0, ROAD_Y + 0.005, 0]}
                    opacity={0.75}
                    scale={7}
                    blur={2.2}
                    far={2.2}
                    color="#000000"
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
