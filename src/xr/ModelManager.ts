import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import type { GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";

export default class ModelManager {
  private scene: THREE.Scene;
  private loader: GLTFLoader;
  private model: THREE.Object3D | null = null;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.loader = new GLTFLoader();
  }

  async load(url: string): Promise<void> {
    const gltf: GLTF = await this.loader.loadAsync(url);
    this.model = gltf.scene;
  }

  place(matrix: THREE.Matrix4 | null) {
    if (!this.model || !matrix) return;

    const clone = this.model.clone();
    clone.applyMatrix4(matrix);

    this.scene.add(clone);
  }
}
