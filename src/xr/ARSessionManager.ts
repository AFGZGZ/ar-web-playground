import * as THREE from "three";

export default class ARSessionManager {
  private renderer: THREE.WebGLRenderer;
  private session: XRSession | null = null;
  private hitTestSource: XRHitTestSource | null = null;
  private refSpace: XRReferenceSpace | null = null;

  constructor(renderer: THREE.WebGLRenderer) {
    this.renderer = renderer;
  }

  async start(): Promise<void> {
    this.session = await navigator.xr!.requestSession("immersive-ar", {
      requiredFeatures: ["hit-test", "local-floor"],
      optionalFeatures: ["dom-overlay"],
      domOverlay: { root: document.body },
    });

    this.session.updateRenderState({
      baseLayer: new XRWebGLLayer(this.session, this.renderer.getContext()),
    });

    this.renderer.xr.setSession(this.session);

    const viewerSpace = await this.session.requestReferenceSpace("viewer");
    this.refSpace = await this.session.requestReferenceSpace("local");

    this.hitTestSource = await (this.session as any).requestHitTestSource({
      space: viewerSpace,
    });
  }

  getSession(): XRSession | null {
    return this.session;
  }

  getHitTestSource(): XRHitTestSource | null {
    return this.hitTestSource;
  }

  getReferenceSpace(): XRReferenceSpace | null {
    return this.refSpace;
  }
}
