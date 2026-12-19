export function CinemaLighting() {
  return (
    <>
      <color attach="background" args={["#09080e"]} />
      <ambientLight intensity={0.52} color="#d9daff" />
      <directionalLight
        position={[0, 5, -10]}
        intensity={3.4}
        color="#ffaf82"
      />
      <directionalLight
        position={[-3, 6, 4]}
        intensity={0.42}
        color="#ffd5ca"
      />
      <pointLight
        position={[3, 5, -9]}
        color="#ff672f"
        intensity={65}
        distance={15}
      />
    </>
  );
}
