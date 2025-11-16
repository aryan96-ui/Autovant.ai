'use client';

import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { useGLTF, OrbitControls } from '@react-three/drei';

function AiAvatar() {
  const gltf = useGLTF('/models/robot-head.glb');
  return <primitive object={gltf.scene} scale={2} />;
}

export default function ComingSoonSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="h-[400px] relative">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 5]} intensity={1} />
              <AiAvatar />
              <OrbitControls
                enableZoom={false}
                autoRotate
                autoRotateSpeed={4}
                minPolarAngle={Math.PI / 2}
                maxPolarAngle={Math.PI / 2}
              />
            </Canvas>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <h2 className="text-4xl font-bold mb-6">Try Our AI Demo</h2>
            <p className="text-xl text-gray-600 mb-8">
              Experience the future of business automation. Our AI demo showcases the
              capabilities of our intelligent agents in real-time.
            </p>
            <div className="space-y-4">
              <button className="w-full md:w-auto bg-primary hover:bg-secondary text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Join Waitlist
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}