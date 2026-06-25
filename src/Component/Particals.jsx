import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadFull } from "tsparticles"; 

const Particals = () => {
    const [init, setInit] = useState(false);

    // تهيئة المحرك هي أهم خطوة في النسخ الجديدة
    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadFull(engine);
        }).then(() => {
            setInit(true);
        });
    }, []);

    if (init) {
        return (
            <Particles
                id="tsparticles"
                options={{
                    fullScreen: { enable: false, zIndex: -1 },
                    particles: {
                        number: { value: 20 },
                        color: { value: "#ffffff" },
                        links: {
                            enable: true,
                            color: "#ffffff",
                            distance: 100,
                        },
                        move: { enable: true, speed: 2 },
                        size: { value: 3 },
                    },
                    background: { color: "#1e1e1fff" },
                }}
                
            />
        );
    }

    return null;
};

export default Particals;