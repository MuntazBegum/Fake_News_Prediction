import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';

export const Globe = () => {
    const meshRef = useRef<any>();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.005;
            // Float effect
            meshRef.current.position.y = Math.sin(state.clock.elapsedTime / 2) * 0.2;
        }
    });

    return (
        <group>
            <ambientLight intensity={0.5} />
            <directionalLight position={[2, 2, 5]} intensity={1} />
            <Sphere ref={meshRef} args={[1.8, 64, 64]} scale={1.2}>
                <MeshDistortMaterial
                    color="#3b82f6"
                    attach="material"
                    distort={0.4}
                    speed={1.5}
                    roughness={0.2}
                    metalness={0.8}
                    wireframe
                />
            </Sphere>
            {/* Inner core */}
            <Sphere args={[1.5, 32, 32]}>
                <meshBasicMaterial color="#1e3a8a" transparent opacity={0.3} />
            </Sphere>
        </group>
    );
};
