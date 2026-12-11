import { GLTFLoader as BaseGLTFLoader } from 'https://unpkg.com/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';
import { KTX2Loader } from 'https://unpkg.com/three@0.170.0/examples/jsm/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'https://unpkg.com/three@0.170.0/examples/jsm/libs/meshopt_decoder.module.js';

let sharedKtx2 = null;
function getKtx2Loader() {
  if (sharedKtx2) return sharedKtx2;
  const gl = document.createElement('canvas').getContext('webgl2') || document.createElement('canvas').getContext('webgl');
  const mockRenderer = {
    extensions: {
      has: (name) => !!(gl && gl.getExtension(name)),
      get: (name) => (gl ? gl.getExtension(name) : null)
    }
  };
  sharedKtx2 = new KTX2Loader()
    .setTranscoderPath('https://unpkg.com/three@0.170.0/examples/jsm/libs/basis/')
    .detectSupport(mockRenderer);
  return sharedKtx2;
}

export class GLTFLoader extends BaseGLTFLoader {
  constructor(manager) {
    super(manager);
    this.setMeshoptDecoder(MeshoptDecoder);
    this.setKTX2Loader(getKtx2Loader());
  }
}
