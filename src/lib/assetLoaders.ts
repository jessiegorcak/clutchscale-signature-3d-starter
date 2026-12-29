import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader.js";

export interface AssetLoaderOptions {
  dracoDecoderPath?: string;
  ktx2TranscoderPath?: string;
  renderer?: THREE.WebGLRenderer;
}

/**
 * KTX2 + Draco-ready GLTF loader for client-specific compressed .glb models.
 * Drop compressed models into /public/models/*.glb and load them through this helper.
 */
export function createSignatureGLTFLoader(options: AssetLoaderOptions = {}) {
  const loader = new GLTFLoader();

  const draco = new DRACOLoader();
  draco.setDecoderPath(
    options.dracoDecoderPath ?? "https://www.gstatic.com/draco/versioned/decoders/1.5.7/"
  );
  draco.preload();
  loader.setDRACOLoader(draco);

  if (options.renderer) {
    const ktx2 = new KTX2Loader();
    ktx2.setTranscoderPath(
      options.ktx2TranscoderPath ??
        "https://unpkg.com/three@0.170.0/examples/jsm/libs/basis/"
    );
    ktx2.detectSupport(options.renderer);
    loader.setKTX2Loader(ktx2);
  }

  return {
    loader,
    dispose: () => {
      draco.dispose();
    },
  };
}
