import { useEffect, useRef } from "react";
import RendererManager from "./three/RendererManager";
import SceneManager from "./three/SceneManager";
import ARSessionManager from "./xr/ARSessionManager";
import HitTestManager from "./xr/HitTestManager";
import ModelManager from "./xr/ModelManager";

export default function ARCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const arRef = useRef<{
    arSession?: ARSessionManager;
    hitTest?: HitTestManager;
    modelManager?: ModelManager;
  }>({});

  useEffect(() => {
    if (!canvasRef.current) return;

    const rendererManager = new RendererManager(canvasRef.current);
    const sceneManager = new SceneManager();

    const renderer = rendererManager.getRenderer();
    const scene = sceneManager.getScene();
    const camera = sceneManager.getCamera();

    const arSession = new ARSessionManager(renderer);
    const hitTest = new HitTestManager(scene);
    const modelManager = new ModelManager(scene);

    modelManager.load("/duck.glb");

    // store refs for later use
    arRef.current = { arSession, hitTest, modelManager };

    renderer.setAnimationLoop((_, frame) => {
      hitTest.update(
        frame,
        arSession.getHitTestSource(),
        arSession.getReferenceSpace(),
      );

      renderer.render(scene, camera);
    });
  }, []);

  const startAR = async () => {
    const { arSession, hitTest, modelManager } = arRef.current;
    if (!arSession || !hitTest || !modelManager) return;

    await arSession.start();

    const session = arSession.getSession();
    if (!session) return;

    session.addEventListener("select", () => {
      modelManager.place(hitTest.getHitMatrix());
    });
  };

  return (
    <>
      <button
        onClick={startAR}
        style={{
          position: "absolute",
          zIndex: 10,
          top: 20,
          left: 20,
        }}
      >
        Start AR
      </button>

      <canvas ref={canvasRef} />
    </>
  );
}
