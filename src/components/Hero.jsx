import { Canvas, useFrame } from '@react-three/fiber'
import { Float, PerspectiveCamera, Sphere, Torus } from '@react-three/drei'
import { useRef } from 'react'

function DataCore() {
  const groupRef = useRef()

  useFrame((state) => {
    if (!groupRef.current) return

    const { x, y } = state.pointer

    groupRef.current.rotation.y += 0.002
    groupRef.current.rotation.x = y * 0.15
    groupRef.current.rotation.z = x * 0.1
  })

  return (
    <group ref={groupRef}>
      {/* Central Core */}
      <Sphere args={[1, 64, 64]}>
        <meshStandardMaterial
          color="#eeeeee"
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>

      {/* Inner dark core */}
      <Sphere args={[0.72, 64, 64]}>
        <meshStandardMaterial
          color="#050505"
          roughness={0.15}
          metalness={0.9}
        />
      </Sphere>

      {/* Orbital rings */}
      <Torus
        args={[1.45, 0.008, 16, 100]}
        rotation={[Math.PI / 2.5, 0, 0]}
      >
        <meshBasicMaterial color="#555555" />
      </Torus>

      <Torus
        args={[1.7, 0.006, 16, 100]}
        rotation={[Math.PI / 3, Math.PI / 5, 0]}
      >
        <meshBasicMaterial color="#333333" />
      </Torus>

      <Torus
        args={[1.25, 0.006, 16, 100]}
        rotation={[Math.PI / 5, Math.PI / 2, 0]}
      >
        <meshBasicMaterial color="#777777" />
      </Torus>

      {/* Small data nodes */}
      <Sphere args={[0.07, 16, 16]} position={[1.65, 0.3, 0]}>
        <meshBasicMaterial color="white" />
      </Sphere>

      <Sphere args={[0.055, 16, 16]} position={[-1.2, 0.8, 0.7]}>
        <meshBasicMaterial color="white" />
      </Sphere>

      <Sphere args={[0.05, 16, 16]} position={[0.4, -1.4, 0.5]}>
        <meshBasicMaterial color="white" />
      </Sphere>

      <Sphere args={[0.045, 16, 16]} position={[-0.8, -0.7, -1.2]}>
        <meshBasicMaterial color="white" />
      </Sphere>
    </group>
  )
}

function Scene() {
  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={[0, 0, 6]}
        fov={45}
      />

      <ambientLight intensity={1.2} />

      <pointLight
        position={[3, 3, 4]}
        intensity={15}
      />

      <pointLight
        position={[-3, -2, 2]}
        intensity={5}
      />

      <Float
        speed={1.5}
        rotationIntensity={0.25}
        floatIntensity={0.4}
      >
        <DataCore />
      </Float>
    </>
  )
}

function Hero() {
  return (
    <section className="hero">

      <div className="hero-content">

        <p className="hero-intro">
          HELLO, I'M
        </p>

        <h1>
          SHRENIK
          <span>NIL</span>
        </h1>

        <div className="hero-role">
          <span>DATA ANALYST</span>
          <span>→</span>
          <span>DATA SCIENTIST</span>
          <span>→</span>
          <span>AI / ML</span>
        </div>

        <p className="hero-description">
          I build data-driven solutions that transform complex
          information into meaningful insights and intelligent systems.
        </p>

        <div className="hero-actions">

          <a
            href="#projects"
            className="primary-button"
          >
            Explore My Work
          </a>

          <a
            href="#contact"
            className="secondary-button"
          >
            Let's Connect
          </a>

        </div>

      </div>

      <div className="hero-visual">

        <Canvas
          dpr={[1, 2]}
          gl={{
            antialias: true,
            alpha: true,
          }}
        >
          <Scene />
        </Canvas>

      </div>

      <div className="hero-scroll">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-line"></div>
      </div>

    </section>
  )
}

export default Hero