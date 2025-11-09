import { useGLTF } from "@react-three/drei";
export const MonsterCan = (props) => {
  const { nodes, materials } = useGLTF("/baatli.glb");
  return (
    <group {...props} dispose={null}>
      <group position={[2.629, 3.278, 0.049]} scale={[0.53, 1.173, 0.53]}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder_1.geometry}
          material={materials["Material.002"]}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder_2.geometry}
          material={materials.upperpart}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cylinder002.geometry}
        material={materials["Material.001"]}
        position={[2.619, 3.288, 0.157]}
        scale={0.119}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cylinder001.geometry}
        material={materials.upperpart}
        position={[2.618, 3.272, 0.024]}
        scale={[0.031, 0.018, 0.031]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={
          nodes["WhatsApp_Image_2025-08-21_at_202540_4ebd7fae"].geometry
        }
        material={materials["WhatsApp Image 2025-08-21 at 20.25.40_4ebd7fae"]}
        position={[2.656, 1.906, -0.623]}
        rotation={[Math.PI / 2, 0, Math.PI]}
        scale={[3.55, 2.203, 2.144]}
      />
    </group>
  );
};

useGLTF.preload("/baatli.glb");
