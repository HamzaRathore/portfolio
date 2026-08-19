import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, Line, MeshDistortMaterial, Sparkles, Stars, Text } from '@react-three/drei'
import useAdaptiveQuality from './useAdaptiveQuality'

const cameraStops = [
  { position: [0, 0.35, 6.2], target: [0, 0.55, 0] },
  { position: [-1.3, 0.1, 5.6], target: [0.1, 0.35, 0.1] },
  { position: [1.3, -0.15, 5.2], target: [0, 0.05, 0] },
  { position: [-1, 0.25, 5], target: [0, 0.2, -0.4] },
  { position: [0.85, 0.15, 5.5], target: [0, 0.05, 0.2] },
]

function lerp(a, b, alpha) {
  return a + (b - a) * alpha
}

function getChoreographyTargets(stagedProgress) {
  const maxIndex = cameraStops.length - 1
  const clampedProgress = Math.min(Math.max(stagedProgress, 0), maxIndex)
  const fromIndex = Math.floor(clampedProgress)
  const toIndex = Math.min(fromIndex + 1, maxIndex)
  const blend = clampedProgress - fromIndex

  const from = cameraStops[fromIndex]
  const to = cameraStops[toIndex]

  return {
    blend,
    position: [
      lerp(from.position[0], to.position[0], blend),
      lerp(from.position[1], to.position[1], blend),
      lerp(from.position[2], to.position[2], blend),
    ],
    target: [
      lerp(from.target[0], to.target[0], blend),
      lerp(from.target[1], to.target[1], blend),
      lerp(from.target[2], to.target[2], blend),
    ],
  }
}

function InitialsEmblem({ initials }) {
  return (
    <group position={[0, 0.1, 1.18]}>
      <Text
        fontSize={0.76}
        maxWidth={2.1}
        lineHeight={0.9}
        anchorX="center"
        anchorY="middle"
        color="#fff0d2"
        outlineColor="#ff8f46"
        outlineWidth={0.028}
      >
        {initials}
      </Text>
      <Text
        position={[0, -0.62, 0]}
        fontSize={0.12}
        anchorX="center"
        anchorY="middle"
        color="#ffb97f"
      >
        ENGINEERING SYSTEMS
      </Text>
    </group>
  )
}

function OrbitBand({ quality }) {
  const points = useMemo(() => {
    const ringPoints = []
    const maxSteps = quality.orbitSteps

    for (let step = 0; step <= maxSteps; step += 1) {
      const angle = (step / maxSteps) * Math.PI * 2
      ringPoints.push([
        Math.cos(angle) * 2.1,
        Math.sin(angle * 2.2) * 0.18,
        Math.sin(angle) * 2.1,
      ])
    }

    return ringPoints
  }, [quality.orbitSteps])

  return (
    <group rotation={[0.8, 0.2, 0.14]}>
      <Line points={points} color="#ffbe77" lineWidth={1.1} transparent opacity={0.64} />
    </group>
  )
}

function CoreMesh({ initials, stagedProgress, quality }) {
  const coreRef = useRef(null)
  const ringRef = useRef(null)
  const shellRef = useRef(null)

  useFrame((state, delta) => {
    const progression = Math.min(Math.max(stagedProgress / 4, 0), 1)

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * (0.28 + progression * 0.22)
      coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.28
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * (0.11 + progression * 0.18)
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.24) * 0.46
    }

    if (shellRef.current) {
      shellRef.current.rotation.y -= delta * 0.08
      shellRef.current.scale.setScalar(1 + progression * 0.05)
    }
  })

  return (
    <group position={[0, 0.6, -0.5]}>
      <Float speed={1.7} rotationIntensity={1.05} floatIntensity={0.9}>
        <mesh ref={coreRef} castShadow receiveShadow>
          <icosahedronGeometry args={[1.25, quality.coreDetail]} />
          <MeshDistortMaterial
            color="#f5cf64"
            roughness={0.1}
            metalness={0.65}
            emissive="#ff7e3f"
            emissiveIntensity={0.28}
            distort={0.26}
            speed={2.2}
          />
        </mesh>
      </Float>

      <mesh ref={ringRef} rotation={[0.8, 0.3, 0.1]}>
        <torusGeometry args={[2.05, 0.06, quality.torusRadial, quality.torusTubular]} />
        <meshStandardMaterial
          color="#ff9546"
          emissive="#d36220"
          emissiveIntensity={0.9}
          metalness={0.72}
          roughness={0.18}
        />
      </mesh>

      <mesh ref={shellRef}>
        <sphereGeometry args={[1.65, quality.shellSegments, quality.shellSegments]} />
        <meshStandardMaterial color="#ffbe77" transparent opacity={0.08} />
      </mesh>

      <OrbitBand quality={quality} />
      <InitialsEmblem initials={initials} />
    </group>
  )
}

function FloatingParticles({ quality }) {
  const nodes = useMemo(
    () =>
      Array.from({ length: quality.particleCount }, (_, index) => ({
        id: index,
        position: [
          (Math.random() - 0.5) * 9,
          (Math.random() - 0.25) * 6,
          -Math.random() * 5 - 1,
        ],
        scale: 0.05 + Math.random() * 0.22,
        speed: 0.4 + Math.random(),
      })),
    [quality.particleCount],
  )

  return (
    <group>
      {nodes.map((node) => (
        <Float
          key={node.id}
          position={node.position}
          speed={node.speed}
          rotationIntensity={0.8}
          floatIntensity={1.2}
        >
          <mesh>
            <octahedronGeometry args={[node.scale, 0]} />
            <meshStandardMaterial color="#ffd07a" roughness={0.3} metalness={0.42} />
          </mesh>
        </Float>
      ))}
    </group>
  )
}

function SceneRig({ initials, activeSection, stagedProgress, quality }) {
  const groupRef = useRef(null)
  const { camera } = useThree()

  useFrame((state, delta) => {
    const choreography = getChoreographyTargets(stagedProgress)
    const pointerX = state.pointer.x * 0.28
    const pointerY = state.pointer.y * 0.18
    const damping = 0.04  // Ultra smooth cinematic damping

    // Only update if the difference is significant to reduce jitter
    const posDiff = Math.abs(choreography.position[0] + pointerX - camera.position.x) + 
                    Math.abs(choreography.position[1] + pointerY - camera.position.y) + 
                    Math.abs(choreography.position[2] - camera.position.z)
    
    if (posDiff > 0.0001) {
      camera.position.x += (choreography.position[0] + pointerX - camera.position.x) * damping
      camera.position.y += (choreography.position[1] + pointerY - camera.position.y) * damping
      camera.position.z += (choreography.position[2] - camera.position.z) * damping
    }
    
    camera.lookAt(choreography.target[0], choreography.target[1], choreography.target[2])

    if (!groupRef.current) {
      return
    }

    const stageTilt = (activeSection - 2) * 0.06
    groupRef.current.rotation.y += (pointerX * 0.5 + stageTilt - groupRef.current.rotation.y) * damping
    groupRef.current.rotation.x += (-pointerY * 0.7 - groupRef.current.rotation.x) * damping
  })

  return (
    <group ref={groupRef}>
      <CoreMesh initials={initials} stagedProgress={stagedProgress} quality={quality} />
      <FloatingParticles quality={quality} />
    </group>
  )
}

function ThreeBackground({ initials = 'MR', activeSection = 0, stagedProgress = 0 }) {
  const { reduceMotion, isLowPower } = useAdaptiveQuality()

  const quality = useMemo(
    () =>
      isLowPower
        ? {
            dpr: [0.75, 1.1],
            coreDetail: 2,
            torusRadial: 16,
            torusTubular: 100,
            shellSegments: 20,
            orbitSteps: 48,
            particleCount: 12,
            starsCount: 500,
            sparklesCount: 30,
          }
        : {
            dpr: [1, 1.35],
            coreDetail: 3,
            torusRadial: 20,
            torusTubular: 140,
            shellSegments: 24,
            orbitSteps: 60,
            particleCount: 18,
            starsCount: 750,
            sparklesCount: 45,
          },
    [isLowPower],
  )

  if (reduceMotion) {
    return null
  }

  return (
    <div className="three-bg" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.4, 6.2], fov: 48 }}
        dpr={quality.dpr}
        gl={{ antialias: !isLowPower, powerPreference: 'high-performance' }}
        performance={{ min: 0.5 }}
      >
        <color attach="background" args={['#06090d']} />
        <fog attach="fog" args={['#06090d', 6, 15]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 4, 2]} intensity={1.25} color="#ffd897" />
        <directionalLight position={[-3, -2, -3]} intensity={0.72} color="#ff7a4f" />
        <pointLight position={[0, 1.5, 3]} intensity={0.42} color="#ffbf73" />
        <Stars
          radius={60}
          depth={35}
          count={quality.starsCount}
          factor={3.6}
          saturation={0}
          fade
          speed={0.75}
        />
        <Sparkles count={quality.sparklesCount} scale={8.5} size={2.3} speed={0.34} color="#ffbf61" />
        <SceneRig
          initials={initials}
          activeSection={activeSection}
          stagedProgress={stagedProgress}
          quality={quality}
        />
      </Canvas>
    </div>
  )
}

export default ThreeBackground
