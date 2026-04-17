import * as THREE from "three";

export default class HitTestManager {
  private reticle: THREE.Mesh;
  private hitMatrix: THREE.Matrix4 | null = null;

  constructor(scene: THREE.Scene) {
    this.reticle = new THREE.Mesh(
      new THREE.RingGeometry(0.1, 0.15, 32).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: 0x00ff00 }),
    );

    this.reticle.matrixAutoUpdate = false;
    this.reticle.visible = false;

    scene.add(this.reticle);
  }

  update(
    frame: XRFrame | undefined,
    hitTestSource: XRHitTestSource | null,
    refSpace: XRReferenceSpace | null,
  ) {
    if (!frame || !hitTestSource || !refSpace) return;

    const hits = (frame as any).getHitTestResults(hitTestSource);

    if (hits.length > 0) {
      const hit = hits[0];
      const pose = hit.getPose(refSpace);

      if (!pose) return;

      this.hitMatrix = new THREE.Matrix4().fromArray(pose.transform.matrix);

      this.reticle.visible = true;
      this.reticle.matrix.fromArray(pose.transform.matrix);
    } else {
      this.reticle.visible = false;
      this.hitMatrix = null;
    }
  }

  getHitMatrix(): THREE.Matrix4 | null {
    return this.hitMatrix;
  }
}
