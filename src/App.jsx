import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { MonsterCan } from "./components/MonsterCan";
const App = () => {
  return (
    <main className="h-screen bg-black">
      <Canvas camera={{ position: [0, 0, 15], fov: 45 }}>
        <ambientLight intensity={0.2} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <OrbitControls />
        <MonsterCan scale={1.5} />
        <Environment preset="studio" />
      </Canvas>
    </main>
  );
};

export default App;
