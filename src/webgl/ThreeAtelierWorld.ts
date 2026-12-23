import * as THREE from 'three';

/**
 * Full-Bleed Cinematic Photorealistic Cloth WebGL Stage (Three.js)
 * - Single high-resolution macro studio embroidery texture (zero cross-dissolve / opacity morphing)
 * - Aspect-correct cover UV mapping with smooth scroll drapery parallax
 * - Heavy-linen multi-harmonic cloth physics + tactile palm-press & directional fold drag
 * - Physically-inspired raking studio lighting & silk thread sheen driven by live 3D fold normals
 * - True RAF pause/resume when off-screen or tab hidden; respects prefers-reduced-motion
 */

class FluidSpring {
  public value: number;
  private velocity = 0;
  private readonly stiffness: number;
  private readonly damping: number;

  public constructor(initial: number, stiffness = 48, dampingRatio = 0.96) {
    this.value = initial;
    this.stiffness = stiffness;
    this.damping = 2 * dampingRatio * Math.sqrt(stiffness);
  }

  public step(target: number, dt: number): number {
    const safeDt = Math.min(dt, 0.05);
    const force = (target - this.value) * this.stiffness;
    const accel = force - this.velocity * this.damping;
    this.velocity += accel * safeDt;
    this.value += this.velocity * safeDt;
    return this.value;
  }
}

const CLOTH_VERT = `
uniform float u_time;
uniform float u_scroll;
uniform float u_scrollVel;
uniform vec2 u_pointer;
uniform vec2 u_pointerVel;
uniform float u_pointerActive;
uniform float u_alive;
uniform float u_aspect;

varying vec2 v_uv;
varying vec3 v_normal;
varying vec3 v_viewPos;
varying float v_elev;

float computeClothHeight(vec2 p) {
  // Slow, heavy atelier linen drapery (wide low-frequency folds)
  float t = u_time * 0.22 * u_alive;
  float s = u_scroll * 2.4;

  float w1 = sin(p.x * 0.92 + p.y * 0.58 + t * 0.78 - s * 0.48) * 0.13;
  float w2 = cos(p.x * 0.54 - p.y * 1.04 - t * 0.52 + s * 0.36) * 0.10;
  float w3 = sin((p.x - p.y) * 1.38 + t * 0.40 - s * 0.55) * 0.035;

  // Soft vertical drapery swell responding to scroll momentum
  float scrollWave = sin(p.y * 1.65 - s * 0.95) * clamp(u_scrollVel * 0.12, -0.11, 0.11);

  // Heavy fabric hand-brush physics: wide pillowy depression + directional cloth fold tuck
  vec2 ptrPos = vec2(u_pointer.x * 2.0, u_pointer.y * 1.35);
  vec2 diff = vec2((p.x - ptrPos.x) * min(u_aspect, 1.8) * 0.5, p.y - ptrPos.y);
  float dist2 = dot(diff, diff);

  float press = -exp(-dist2 * 0.72) * 0.145 * u_pointerActive;

  vec2 vel = clamp(u_pointerVel, vec2(-1.2), vec2(1.2));
  float dirFold = dot(diff, vel) * exp(-dist2 * 0.95) * 0.13 * u_pointerActive;

  return w1 + w2 + w3 + scrollWave + press + dirFold;
}

void main() {
  v_uv = uv;
  vec2 p = position.xy;

  float h = computeClothHeight(p);

  float eps = 0.026;
  float hx = computeClothHeight(p + vec2(eps, 0.0));
  float hy = computeClothHeight(p + vec2(0.0, eps));
  vec3 localNormal = normalize(vec3((h - hx) / eps, (h - hy) / eps, 1.0));

  vec3 displaced = vec3(
    position.x + (h - hx) * 0.075,
    position.y + (h - hy) * 0.075,
    position.z + h
  );

  vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
  v_viewPos = -mvPos.xyz;
  v_normal = normalize(normalMatrix * localNormal);
  v_elev = h;

  gl_Position = projectionMatrix * mvPos;
}
`;

const CLOTH_FRAG = `
precision highp float;

uniform sampler2D u_tex;
uniform float u_texReady;
uniform float u_scroll;
uniform vec2 u_pointer;
uniform float u_pointerActive;
uniform float u_viewAspect;
uniform float u_imgAspect;

varying vec2 v_uv;
varying vec3 v_normal;
varying vec3 v_viewPos;
varying float v_elev;

vec2 coverUv(vec2 uv, float viewAspect, float imgAspect) {
  vec2 scaled = uv;
  if (viewAspect > imgAspect) {
    float ratio = imgAspect / viewAspect;
    // Gentle vertical cloth glide as user scrolls through Beats 01-03 (no crossfade)
    float scrollShift = (u_scroll - 0.5) * (1.0 - ratio) * 0.35;
    scaled.y = (uv.y - 0.5) * ratio + 0.5 - scrollShift;
  } else {
    float ratio = viewAspect / imgAspect;
    // On narrow portrait viewports, frame the embroidered right side cleanly
    float anchorX = mix(0.78, 0.5, smoothstep(0.55, 1.15, viewAspect));
    scaled.x = (uv.x - 0.5) * ratio + anchorX;
  }
  return scaled;
}

void main() {
  vec3 N = normalize(v_normal);
  vec3 V = normalize(v_viewPos);

  // Aspect-correct cover UV + physical fold stretch from 3D cloth normals
  vec2 baseUv = coverUv(v_uv, u_viewAspect, u_imgAspect);
  vec2 warpUv = clamp(
    baseUv + vec2(N.x, N.y) * 0.013 + vec2(0.0, v_elev * 0.01 - u_scroll * 0.025),
    0.002,
    0.998
  );

  vec3 fallbackBg = vec3(0.071, 0.067, 0.063);
  vec3 texColor = u_texReady > 0.5 ? texture2D(u_tex, warpUv).rgb : fallbackBg;

  // Raking gallery light reacting purely to 3D cloth folds & subtle cursor angle
  vec3 lightDir = normalize(vec3(
    0.42 + u_pointer.x * 0.38 * u_pointerActive,
    0.38 + u_pointer.y * 0.32 * u_pointerActive,
    0.84
  ));
  float diff = dot(N, lightDir) * 0.5 + 0.5;

  vec3 H = normalize(lightDir + V);
  float spec = pow(max(dot(N, H), 0.0), 22.0);
  float velvetRim = pow(1.0 - max(dot(N, V), 0.0), 2.8);

  // Pure opaque photographic fabric with live 3D fold shading & silk thread sheen
  vec3 color = texColor * mix(0.82, 1.14, smoothstep(0.16, 0.88, diff));
  color += vec3(0.98, 0.93, 0.85) * (spec * 0.13 + velvetRim * 0.06);

  gl_FragColor = vec4(color, 1.0);
}
`;

export class ThreeAtelierWorld {
  private readonly container: HTMLElement;
  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.PerspectiveCamera | null = null;
  private material: THREE.ShaderMaterial | null = null;
  private mesh: THREE.Mesh | null = null;
  private geometry: THREE.BufferGeometry | null = null;
  private texture: THREE.Texture | null = null;
  private fallbackEl: HTMLElement | null = null;

  private readonly scrollSpring = new FluidSpring(0, 28, 0.98);
  private readonly pointerXSpring = new FluidSpring(0, 20, 0.98);
  private readonly pointerYSpring = new FluidSpring(0, 20, 0.98);
  private readonly pointerActiveSpring = new FluidSpring(0, 14, 0.98);

  private targetScroll = 0;
  private lastScroll = 0;
  private scrollVelocity = 0;

  private targetPointerX = 0.2;
  private targetPointerY = 0.05;
  private lastPointerX = 0.2;
  private lastPointerY = 0.05;
  private pointerVelX = 0;
  private pointerVelY = 0;
  private pointerActiveTarget = 0;

  private isVisible = true;
  private readonly reducedMotion: boolean;
  private readonly isTouchDevice: boolean;
  private lastResizeWidth = 0;
  private rafId: number | null = null;
  private lastTime = 0;
  private elapsedTime = 0;
  private disposed = false;

  public constructor(container: HTMLElement) {
    this.container = container;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.isTouchDevice = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768;
    this.initRenderer();
    this.bindEvents();
    this.startLoop();
  }

  private initRenderer(): void {
    const canvas = document.createElement('canvas');
    const useAA = !this.isTouchDevice;
    const contextAttrs: WebGLContextAttributes = {
      alpha: false,
      antialias: useAA,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false,
    };

    const gl =
      (canvas.getContext('webgl2', contextAttrs) as WebGL2RenderingContext | null) ??
      (canvas.getContext('webgl', contextAttrs) as WebGLRenderingContext | null);

    if (!gl) {
      this.buildCssFallback();
      return;
    }

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas,
        context: gl,
        antialias: useAA,
        alpha: false,
      });
    } catch {
      this.buildCssFallback();
      return;
    }

    const maxDpr = this.isTouchDevice ? 1.25 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.container.appendChild(canvas);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 1, 0.1, 20);
    this.camera.position.set(0, 0, 3.15);

    this.material = new THREE.ShaderMaterial({
      vertexShader: CLOTH_VERT,
      fragmentShader: CLOTH_FRAG,
      uniforms: {
        u_tex: { value: null },
        u_texReady: { value: 0 },
        u_time: { value: 0 },
        u_scroll: { value: 0 },
        u_scrollVel: { value: 0 },
        u_pointer: { value: new THREE.Vector2(0.2, 0.05) },
        u_pointerVel: { value: new THREE.Vector2(0, 0) },
        u_pointerActive: { value: 0 },
        u_alive: { value: this.reducedMotion ? 0 : 1 },
        u_aspect: { value: 1 },
        u_viewAspect: { value: 16 / 9 },
        u_imgAspect: { value: 16 / 9 },
      },
    });

    const segX = this.isTouchDevice ? 36 : 128;
    const segY = this.isTouchDevice ? 28 : 96;
    this.geometry = new THREE.PlaneGeometry(4.4, 3.0, segX, segY);
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.scene.add(this.mesh);

    this.loadFabricTexture();
    this.resize(true);
  }

  private loadFabricTexture(): void {
    if (!this.renderer || !this.material) return;
    const loader = new THREE.TextureLoader();
    const maxAniso = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());

    loader.load(`${import.meta.env.BASE_URL}images/hero-fabric-1.jpg`, (tex) => {
      if (this.disposed || !this.material) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;

      this.texture = tex;
      this.material.uniforms.u_tex.value = tex;
      this.material.uniforms.u_texReady.value = 1;

      const img = tex.image as { width?: number; height?: number } | undefined;
      if (img?.width && img?.height) {
        this.material.uniforms.u_imgAspect.value = img.width / img.height;
      }
      if (this.reducedMotion) this.renderOnce();
    });
  }

  private buildCssFallback(): void {
    const el = document.createElement('div');
    el.className = 'fabric-fallback';
    el.setAttribute('aria-hidden', 'true');
    this.container.appendChild(el);
    this.fallbackEl = el;
  }

  private resize(force = false): void {
    const width = Math.max(1, this.container.clientWidth || window.innerWidth);
    // On mobile touch browsers (iOS Safari), ignore vertical-only address bar height changes
    // during scroll to prevent WebGL buffer reallocation, flicker, and aspect-ratio jumps.
    if (!force && this.isTouchDevice && Math.abs(width - this.lastResizeWidth) < 2) {
      return;
    }
    this.lastResizeWidth = width;
    const height = Math.max(1, this.container.clientHeight || window.innerHeight);
    const aspect = width / height;

    if (this.renderer && this.camera && this.material && this.mesh) {
      this.renderer.setSize(width, height, false);
      this.camera.aspect = aspect;
      this.camera.updateProjectionMatrix();

      const vFovRad = (this.camera.fov * Math.PI) / 180;
      const visibleHeight = 2 * Math.tan(vFovRad / 2) * this.camera.position.z;
      const visibleWidth = visibleHeight * aspect;
      this.mesh.scale.set((visibleWidth / 4.4) * 1.16, (visibleHeight / 3.0) * 1.16, 1);

      this.material.uniforms.u_aspect.value = aspect;
      this.material.uniforms.u_viewAspect.value = aspect;
    }
  }

  private readonly handleResize = (): void => {
    this.resize(false);
  };

  private readonly handlePointerMove = (e: PointerEvent): void => {
    if (this.reducedMotion || this.isTouchDevice || e.pointerType !== 'mouse') return;
    const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    this.targetPointerX = Math.max(-1.1, Math.min(1.1, nx));
    this.targetPointerY = Math.max(-1.1, Math.min(1.1, ny));
    this.pointerActiveTarget = 1;
  };

  private readonly handlePointerLeave = (): void => {
    this.pointerActiveTarget = 0;
  };

  private readonly handleVisibilityChange = (): void => {
    this.syncLoopState();
  };

  private bindEvents(): void {
    window.addEventListener('resize', this.handleResize, { passive: true });
    window.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', this.handlePointerLeave, { passive: true });
    document.addEventListener('visibilitychange', this.handleVisibilityChange, { passive: true });
  }

  public setScrollProgress(progress: number): void {
    this.targetScroll = Math.max(0, Math.min(1, progress));
  }

  public setStageVisible(visible: boolean): void {
    if (this.isVisible === visible) return;
    this.isVisible = visible;
    this.container.style.visibility = visible ? 'visible' : 'hidden';
    this.syncLoopState();
  }

  private syncLoopState(): void {
    const shouldRun = !this.disposed && this.isVisible && !document.hidden;
    if (shouldRun && this.rafId === null) {
      this.lastTime = performance.now();
      this.rafId = window.requestAnimationFrame(this.tick);
    } else if (!shouldRun && this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  public setThemeMode(_isDark: boolean): void {
    // Full-bleed cinematic dark textile stage maintains consistent high-contrast editorial lighting
  }

  private renderOnce(): void {
    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
  }

  private readonly tick = (now: number): void => {
    if (this.disposed || !this.isVisible || document.hidden) {
      this.rafId = null;
      return;
    }
    this.rafId = window.requestAnimationFrame(this.tick);

    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;

    if (!this.reducedMotion) {
      this.elapsedTime += dt;
    }

    const smoothScroll = this.scrollSpring.step(this.targetScroll, dt);
    const rawScrollVel = dt > 0.001 ? (smoothScroll - this.lastScroll) / dt : 0;
    this.scrollVelocity += (rawScrollVel - this.scrollVelocity) * Math.min(1, dt * 7);
    this.lastScroll = smoothScroll;

    const px = this.pointerXSpring.step(this.targetPointerX, dt);
    const py = this.pointerYSpring.step(this.targetPointerY, dt);
    const rawVx = dt > 0.001 ? (px - this.lastPointerX) / dt : 0;
    const rawVy = dt > 0.001 ? (py - this.lastPointerY) / dt : 0;
    this.pointerVelX += (rawVx - this.pointerVelX) * Math.min(1, dt * 4);
    this.pointerVelY += (rawVy - this.pointerVelY) * Math.min(1, dt * 4);
    this.lastPointerX = px;
    this.lastPointerY = py;

    const ptrActive = this.pointerActiveSpring.step(this.pointerActiveTarget, dt);

    if (this.material && this.mesh) {
      if (!this.isTouchDevice) {
        this.mesh.rotation.y = px * 0.028 * ptrActive;
        this.mesh.rotation.x = -py * 0.02 * ptrActive;
      }

      this.material.uniforms.u_time.value = this.elapsedTime;
      this.material.uniforms.u_scroll.value = smoothScroll;
      this.material.uniforms.u_scrollVel.value = this.isTouchDevice
        ? this.scrollVelocity * 0.35
        : this.scrollVelocity;
      this.material.uniforms.u_pointer.value.set(px, py);
      this.material.uniforms.u_pointerVel.value.set(this.pointerVelX, this.pointerVelY);
      this.material.uniforms.u_pointerActive.value = this.isTouchDevice ? 0 : ptrActive;
      this.renderOnce();
    } else if (this.fallbackEl) {
      this.fallbackEl.style.setProperty('--ptr-x', `${(px * 0.5 + 0.5) * 100}%`);
      this.fallbackEl.style.setProperty('--ptr-y', `${(-py * 0.5 + 0.5) * 100}%`);
    }
  };

  private startLoop(): void {
    this.syncLoopState();
  }

  public destroy(): void {
    this.disposed = true;
    if (this.rafId !== null) window.cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('pointermove', this.handlePointerMove);
    document.removeEventListener('pointerleave', this.handlePointerLeave);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    this.texture?.dispose();
    this.geometry?.dispose();
    this.material?.dispose();
    this.renderer?.dispose();
  }
}
