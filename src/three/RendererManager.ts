import * as THREE from "three";

export default class RendererManager {
  private renderer: THREE.WebGLRenderer;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });

    this.renderer.setPixelRatio(window.devicePixelRatio);
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.xr.enabled = true;
    this.renderer.getContext().makeXRCompatible();
    this.renderer.shadowMap.enabled = true;
  }

  getRenderer(): THREE.WebGLRenderer {
    return this.renderer;
  }
}
