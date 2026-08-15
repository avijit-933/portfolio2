import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// Generates points evenly distributed on a sphere (fibonacci sphere)
function useSpherePoints(count, radius) {
  return useMemo(() => {
    const points = []
    const phi = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const theta = phi * i
      const x = Math.cos(theta) * r
      const z = Math.sin(theta) * r
      points.push(new THREE.Vector3(x * radius, y * radius, z * radius))
    }
    return points
  }, [count, radius])
}

function NeuralNodes() {
  const groupRef = useRef()
  const points = useSpherePoints(70, 2.4)

  // Connect nearby nodes to sketch a "neural network" look
  const lines = useMemo(() => {
    const segs = []
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        if (points[i].distanceTo(points[j]) < 0.85) {
          segs.push(points[i], points[j])
        }
      }
    }
    return segs
  }, [points])

  const lineGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(lines)
    return geo
  }, [lines])

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.15
    }
  })

  return (
    <group ref={groupRef}>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#00E5FF" transparent opacity={0.25} />
      </lineSegments>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color={i % 3 === 0 ? '#00FFB3' : '#7B61FF'} />
        </mesh>
      ))}
    </group>
  )
}

function ParticleField() {
  const ref = useRef()
  const count = 600
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12
      arr[i * 3 + 2] = (Math.random() - 0.5) * 12
    }
    return arr
  }, [])

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#00E5FF" transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

export default function NeuralGlobe() {
  return (
    <div className="absolute inset-0 -z-0">
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <NeuralNodes />
        <ParticleField />
      </Canvas>
    </div>
  )
}
