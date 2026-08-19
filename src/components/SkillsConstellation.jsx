import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, Text } from '@react-three/drei'
import useAdaptiveQuality from './useAdaptiveQuality'

function ConstellationScene({ skills, activeIndex, onActiveChange, quality }) {
  const groupRef = useRef(null)

  const nodes = useMemo(() => {
    return skills.map((skill, index) => {
      const angle = (index / skills.length) * Math.PI * 2
      const radius = 2.45 + (index % 2) * 0.45

      return {
        category: skill.category,
        color: index % 2 === 0 ? '#ffbd72' : '#ff8b4a',
        position: [Math.cos(angle) * radius, Math.sin(angle * 1.35) * 0.58, Math.sin(angle) * radius],
      }
    })
  }, [skills])

  useFrame((state, delta) => {
    if (!groupRef.current) {
      return
    }

    groupRef.current.rotation.y += delta * 0.18
    groupRef.current.rotation.x += (state.pointer.y * 0.2 - groupRef.current.rotation.x) * delta * 1.8
    groupRef.current.rotation.z += (state.pointer.x * 0.1 - groupRef.current.rotation.z) * delta * 1.5
  })

  return (
    <group ref={groupRef}>
      <mesh>
        <icosahedronGeometry args={[1.02, quality.coreDetail]} />
        <meshStandardMaterial color="#ff9448" emissive="#d55f1e" emissiveIntensity={0.6} roughness={0.2} metalness={0.66} />
      </mesh>

      <mesh scale={1.45}>
        <sphereGeometry args={[1, quality.shellSegments, quality.shellSegments]} />
        <meshStandardMaterial color="#ffc07b" transparent opacity={0.1} />
      </mesh>

      {nodes.map((node, index) => {
        const isActive = index === activeIndex

        return (
          <group key={node.category}>
            <Line points={[[0, 0, 0], node.position]} color={isActive ? '#ffe2b8' : '#ffb870'} lineWidth={1} transparent opacity={isActive ? 0.9 : 0.45} />
            <Float speed={1 + index * 0.06} floatIntensity={0.6} rotationIntensity={0.4} position={node.position}>
              <mesh onPointerOver={() => onActiveChange(index)} onClick={() => onActiveChange(index)}>
                <sphereGeometry args={[isActive ? 0.19 : 0.14, quality.nodeSegments, quality.nodeSegments]} />
                <meshStandardMaterial
                  color={isActive ? '#fff0d6' : node.color}
                  emissive={isActive ? '#ff9650' : '#9f4316'}
                  emissiveIntensity={isActive ? 0.9 : 0.45}
                  roughness={0.22}
                  metalness={0.52}
                />
              </mesh>
              {isActive && (
                <Text position={[0, 0.28, 0]} fontSize={0.14} anchorX="center" anchorY="bottom" color="#ffe0bb">
                  {node.category}
                </Text>
              )}
            </Float>
          </group>
        )
      })}
    </group>
  )
}

function SkillsConstellation({ skills }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const { reduceMotion, isLowPower } = useAdaptiveQuality()
  const activeSkill = skills[activeIndex] ?? skills[0]

  const quality = useMemo(
    () =>
      isLowPower
        ? {
            dpr: [0.75, 1.1],
            coreDetail: 2,
            shellSegments: 18,
            nodeSegments: 12,
          }
        : {
            dpr: [1, 1.3],
            coreDetail: 3,
            shellSegments: 24,
            nodeSegments: 14,
          },
    [isLowPower],
  )

  return (
    <div className="skills-constellation-wrap reveal" style={{ '--reveal-delay': '70ms' }}>
      <div className="skills-constellation-canvas" aria-hidden="true">
        {!reduceMotion && (
          <Canvas
            camera={{ position: [0, 0.2, 6.4], fov: 45 }}
            dpr={quality.dpr}
            gl={{ antialias: !isLowPower, powerPreference: 'high-performance' }}
            performance={{ min: 0.55 }}
          >
            <ambientLight intensity={0.52} />
            <directionalLight position={[2, 3, 2]} intensity={1.05} color="#ffd091" />
            <pointLight position={[-3, -2, -2]} intensity={0.5} color="#ff8247" />
            <ConstellationScene
              skills={skills}
              activeIndex={activeIndex}
              onActiveChange={setActiveIndex}
              quality={quality}
            />
          </Canvas>
        )}
      </div>

      <div className="skills-constellation-meta">
        <p className="constellation-kicker">Tech Planet System</p>
        <h3>{activeSkill.category}</h3>
        <p>Hover any orb to inspect a stack cluster and reveal key technologies from this area.</p>
        <ul>
          {activeSkill.items.slice(0, 4).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default SkillsConstellation
