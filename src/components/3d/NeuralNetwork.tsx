import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Instances, Instance, Line } from '@react-three/drei';
import * as THREE from 'three';

const numNodes = 30;
const connectionThreshold = 2.5;

const NeuralNetwork = ({ analyzing, result }: { analyzing: boolean, result: 'Real' | 'Fake' | null }) => {
    const nodes = useMemo(() => {
        const temp = [];
        for (let i = 0; i < numNodes; i++) {
            temp.push({
                position: new THREE.Vector3(
                    (Math.random() - 0.5) * 8,
                    (Math.random() - 0.5) * 8,
                    (Math.random() - 0.5) * 8
                ),
                speed: Math.random() * 0.02 + 0.01
            });
        }
        return temp;
    }, []);

    const connections = useMemo(() => {
        const lines = [];
        for (let i = 0; i < numNodes; i++) {
            for (let j = i + 1; j < numNodes; j++) {
                if (nodes[i].position.distanceTo(nodes[j].position) < connectionThreshold) {
                    lines.push([nodes[i].position, nodes[j].position]);
                }
            }
        }
        return lines;
    }, [nodes]);

    const groupRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (!groupRef.current) return;

        // Rotate the whole network
        groupRef.current.rotation.y += 0.001;
        groupRef.current.rotation.x += 0.0005;

        // Glitch effect if fake
        if (result === 'Fake') {
            groupRef.current.position.x = (Math.random() - 0.5) * 0.1;
            groupRef.current.position.y = (Math.random() - 0.5) * 0.1;
        } else {
            groupRef.current.position.set(0, 0, 0);
        }
    });

    const nodeColor = analyzing ? "#eab308" : result === 'Fake' ? "#ef4444" : result === 'Real' ? "#3b82f6" : "#475569";
    const lineColor = analyzing ? "#facc15" : result === 'Fake' ? "#fca5a5" : result === 'Real' ? "#93c5fd" : "#334155";

    return (
        <group ref={groupRef}>
            <Instances range={numNodes}>
                <sphereGeometry args={[0.1, 16, 16]} />
                <meshBasicMaterial color={nodeColor} />
                {nodes.map((node, i) => (
                    <Instance key={i} position={node.position} />
                ))}
            </Instances>

            {connections.map((line, i) => (
                <Line
                    key={i}
                    points={line}
                    color={lineColor}
                    lineWidth={1}
                    transparent
                    opacity={0.3}
                />
            ))}
        </group>
    );
};

export default NeuralNetwork;
