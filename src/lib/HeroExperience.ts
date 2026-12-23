import * as THREE from 'three';
import debounce from 'lodash.debounce';
import { damp } from '@/lib/damp';

const VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
}
`;

const FRAGMENT_SHADER = `
varying vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uMouse;
uniform vec2 uResolution;
uniform vec2 uImageResolution;
uniform float uProgress;
uniform float uStrength;
uniform float uTime;

vec2 coverUV(vec2 uv, vec2 res, vec2 img) {
  float rs = res.x / res.y;
  float ri = img.x / img.y;
  if (rs > ri) {
    float scale = ri / rs;
    uv.y = uv.y * scale + 0.5 * (1.0 - scale);
  } else {
    float scale = rs / ri;
    uv.x = uv.x * scale + 0.5 * (1.0 - scale);
  }
  return uv;
}

void main() {
  vec2 uv = coverUV(vUv, uResolution, uImageResolution);
  if (uProgress > 0.0) {
    vec2 diff = vUv - uMouse;
    vec2 stripe = floor((vUv - vec2(0.5)) * vec2(10.0, 1.0) + vec2(0.5)) / vec2(10.0, 1.0) * 0.3;
    uv -= stripe * abs(0.5 - diff) * uStrength * uProgress;
    float dist = length(vUv.x - uMouse.x);
    float pulse = sin(uTime * 5.0 - dist * 20.0) * (1.0 - smoothstep(0.0, 0.5, dist)) * 0.1 * uProgress;
    uv.x += (vUv.x - uMouse.x) * pulse;
  }

  float splitAmount = 0.005 * uProgress;
  vec2 rUv = uv;
  vec2 gUv = uv;
  vec2 bUv = uv + vec2(splitAmount, 0.0);

  float r = texture2D(uImage, clamp(rUv, 0.0, 1.0)).r;
  float g = texture2D(uImage, clamp(gUv, 0.0, 1.0)).g;
  float b = texture2D(uImage, clamp(bUv, 0.0, 1.0)).b;

  gl_FragColor = vec4(r, g, b, 1.0);
}
`;

export interface HeroExperienceOptions {
  activeImageSrc?: string;
}

export class HeroExperience {
  private canvas: HTMLCanvasElement;
  private canvasParent: HTMLElement | null;
  private clock: THREE.Clock;
  private texture: THREE.CanvasTexture<ImageBitmap> | null;
  private imageResolution: THREE.Vector2;
  private lastTime: number;
  private targetProgress: number;
  private targetMouse: THREE.Vector2;
  private dampedMouse: THREE.Vector2;
  private isRendering: boolean;
  private moveTimeout: ReturnType<typeof setTimeout> | null;
  private observer: IntersectionObserver | null;
  private loader: THREE.ImageBitmapLoader;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.OrthographicCamera;
  private material: THREE.ShaderMaterial;
  private mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private debouncedOnWindowResize: ReturnType<typeof debounce>;

  constructor(canvas: HTMLCanvasElement, options: HeroExperienceOptions = {}) {
    this.canvas = canvas;
    this.canvasParent = canvas.parentElement;
    this.clock = new THREE.Clock();
    this.texture = null;
    this.imageResolution = new THREE.Vector2(1, 1);
    this.lastTime = 0;
    this.targetProgress = 0;
    this.targetMouse = new THREE.Vector2(0, 0);
    this.dampedMouse = new THREE.Vector2(0, 0);
    this.isRendering = true;
    this.moveTimeout = null;
    this.observer = null;

    this.loader = new THREE.ImageBitmapLoader();
    this.loader.setOptions({ imageOrientation: 'flipY' });

    const dpr = this.dpr;
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(dpr);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.NoToneMapping;

    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    this.camera.position.z = 1;

    const geometry = new THREE.PlaneGeometry(2, 2);
    this.material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: {
        uImage: { value: null },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uResolution: { value: new THREE.Vector2(1, 1) },
        uImageResolution: { value: this.imageResolution },
        uProgress: { value: 0 },
        uStrength: { value: 0 },
        uTime: { value: 0 },
      },
    });
    this.material.toneMapped = false;

    this.mesh = new THREE.Mesh(geometry, this.material);
    this.scene.add(this.mesh);

    this.onWindowResize = this.onWindowResize.bind(this);
    this.debouncedOnWindowResize = debounce(this.onWindowResize, 100);
    this.onPointerMove = this.onPointerMove.bind(this);
    this.renderLoop = this.renderLoop.bind(this);

    this.resize(canvas.offsetWidth || 1, canvas.offsetHeight || 1, dpr);
    if (options.activeImageSrc) {
      this.setTexture(options.activeImageSrc);
    }

    this.renderer.setAnimationLoop(this.renderLoop);
    window.addEventListener('resize', this.debouncedOnWindowResize);
    document.addEventListener('pointermove', this.onPointerMove);

    this.observer = new IntersectionObserver(
      (entries) => {
        this.isRendering = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0 }
    );
    this.observer.observe(canvas);

    document.dispatchEvent(new Event('experience-ready'));
  }

  get dpr(): number {
    return Math.min(window.devicePixelRatio || 1, 2);
  }

  private renderLoop(): void {
    if (!this.isRendering || !this.texture) return;
    const elapsed = this.clock.getElapsedTime();
    const delta = Math.max(0.0001, elapsed - this.lastTime);
    this.lastTime = elapsed;

    this.material.uniforms.uTime.value = elapsed;
    damp(this.material.uniforms.uProgress, 'value', this.targetProgress, 1, delta, undefined, undefined, 1e-5);
    damp(this.material.uniforms.uStrength, 'value', 2 * this.targetProgress, 1, delta, undefined, undefined, 1e-5);
    damp(this.dampedMouse, 'x', this.targetMouse.x, 1, delta, undefined, undefined, 1e-5);
    damp(this.dampedMouse, 'y', this.targetMouse.y, 1, delta, undefined, undefined, 1e-5);
    this.material.uniforms.uMouse.value.set(this.dampedMouse.x, this.dampedMouse.y);

    this.renderer.render(this.scene, this.camera);
  }

  private resize(width: number, height: number, dpr: number): void {
    const w = Math.max(1, Math.floor(width));
    const h = Math.max(1, Math.floor(height));
    this.canvas.width = w * dpr;
    this.canvas.height = h * dpr;
    this.renderer.setPixelRatio(Math.min(dpr, 2));
    this.renderer.setSize(w, h, false);
    this.material.uniforms.uResolution.value.set(w, h);
    this.camera.left = -1;
    this.camera.right = 1;
    this.camera.top = 1;
    this.camera.bottom = -1;
    this.camera.updateProjectionMatrix();
  }

  private onWindowResize(): void {
    if (!this.canvasParent) return;
    this.resize(this.canvasParent.offsetWidth || 1, this.canvasParent.offsetHeight || 1, this.dpr);
  }

  private onPointerMove(e: PointerEvent): void {
    if (!this.canvasParent) return;
    const rect = this.canvasParent.getBoundingClientRect();
    const x = (e.clientX - rect.left) / (rect.width || 1);
    const y = 1 - (e.clientY - rect.top) / (rect.height || 1);
    this.targetMouse.set(x, y);
    this.targetProgress = 1;
    if (this.moveTimeout) clearTimeout(this.moveTimeout);
    this.moveTimeout = setTimeout(() => {
      this.targetProgress = 0;
    }, 250);
  }

  setTexture(src: string): void {
    if (!this.material || !src) return;
    this.loader.load(
      src,
      (bitmap) => {
        const tex = new THREE.CanvasTexture(bitmap);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        if (this.texture) this.texture.dispose();
        this.texture = tex;
        this.material.uniforms.uImage.value = tex;
        this.imageResolution.set(bitmap.width, bitmap.height);
        this.material.uniforms.uImageResolution.value = this.imageResolution;
        requestAnimationFrame(() => {
          document.dispatchEvent(new Event('texture-loaded'));
        });
      },
      undefined,
      (err) => {
        console.error('Failed to load texture:', err);
      }
    );
  }

  destroy(): void {
    this.renderer.setAnimationLoop(null);
    this.mesh.geometry.dispose();
    this.material.dispose();
    if (this.texture) this.texture.dispose();
    this.renderer.dispose();
    window.removeEventListener('resize', this.debouncedOnWindowResize);
    document.removeEventListener('pointermove', this.onPointerMove);
    this.debouncedOnWindowResize.cancel?.();
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    if (this.moveTimeout) clearTimeout(this.moveTimeout);
  }
}
