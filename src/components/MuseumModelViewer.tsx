import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Box,
  ChevronDown,
  ChevronUp,
  Layers,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { useMuseum } from '../context/MuseumContext';
import type { HallData } from '../types/museum';

interface MuseumModelViewerProps {
  hall: HallData;
}

interface ModelStats {
  meshes: number;
  triangles: number;
}

type LoadState = 'loading' | 'ready' | 'error';

const _box = new THREE.Box3();
const _size = new THREE.Vector3();
const _center = new THREE.Vector3();
const _dir = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.06,
      size / 2,
      size / 2,
      size * 0.48
    );
    grad.addColorStop(0, 'rgba(0,0,0,0.58)');
    grad.addColorStop(0.55, 'rgba(0,0,0,0.22)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function disposeObjectTree(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh) {
      mesh.geometry?.dispose();
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of mats) {
        if (!m) continue;
        for (const key of Object.keys(m)) {
          const val = (m as unknown as Record<string, unknown>)[key];
          if (val && typeof val === 'object' && 'isTexture' in val) {
            (val as THREE.Texture).dispose();
          }
        }
        m.dispose();
      }
    }
  });
}

export function MuseumModelViewer({ hall }: MuseumModelViewerProps) {
  const { language, t } = useMuseum();
  const isAr = language === 'ar';
  const glbPath = hall.modelSlot.glbPath;
  const modelKind = hall.modelSlot.modelKind ?? 'educational-reconstruction';

  const mountRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const defaultCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(2.8, 1.8, 3.2));
  const defaultTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.9, 0));
  const autoRotateRef = useRef<boolean>(true);
  const requestRenderRef = useRef<() => void>(() => {});
  const isSoftwareGlRef = useRef<boolean>(false);
  const isArRef = useRef<boolean>(isAr);
  isArRef.current = isAr;

  const [loadState, setLoadState] = useState<LoadState>('loading');
  const [progress, setProgress] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [stats, setStats] = useState<ModelStats | null>(null);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [controlsExpanded, setControlsExpanded] = useState<boolean>(true);
  const [retryToken, setRetryToken] = useState<number>(0);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current && !isSoftwareGlRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
    requestRenderRef.current();
  }, [autoRotate]);

  const handleResetView = useCallback(() => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    cam.position.copy(defaultCamPosRef.current);
    ctrl.target.copy(defaultTargetRef.current);
    ctrl.update();
    requestRenderRef.current();
  }, []);

  const handleZoom = useCallback((factor: number) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    _dir.subVectors(cam.position, ctrl.target);
    const nextDist = THREE.MathUtils.clamp(
      _dir.length() * factor,
      ctrl.minDistance,
      ctrl.maxDistance
    );
    _dir.setLength(nextDist);
    cam.position.copy(ctrl.target).add(_dir);
    ctrl.update();
    requestRenderRef.current();
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || !glbPath) return;

    let disposed = false;
    let frameId = 0;
    let timerId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let userInteracted = false;
    let loadedModel: THREE.Object3D | null = null;
    const modelSize = new THREE.Vector3();
    const modelCenter = new THREE.Vector3();

    setLoadState('loading');
    setProgress(0);
    setErrorMsg('');
    setStats(null);

    const isSoftwareGl = detectSoftwareWebGL();
    isSoftwareGlRef.current = isSoftwareGl;

    const width = Math.max(container.clientWidth, 300);
    const height = Math.max(container.clientHeight, 260);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setLoadState('error');
      setErrorMsg(
        isArRef.current
          ? 'تعذّر تشغيل محرك العرض ثلاثي الأبعاد (WebGL) على هذا الجهاز أو المتصفح.'
          : 'WebGL could not be initialized on this browser or device.'
      );
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.9;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x161412);
    scene.fog = new THREE.Fog(0x161412, 9.5, 24);
    scene.environmentIntensity = 0.36;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.05, 60);
    camera.position.set(2.8, 1.8, 3.2);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 0.8;
    controls.maxDistance = 14;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
    controls.autoRotateSpeed = 1.1;
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_ROTATE,
    };
    controlsRef.current = controls;

    // 3-point warm/cool museum studio lighting rig tuned for stone/bronze/clay contrast
    const hemiLight = new THREE.HemisphereLight(0xc5d6ec, 0x2b2218, 0.38);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffecd0, 1.9);
    keyLight.position.set(4.8, 5.2, 3.4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    const d = 3.2;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xaec8e8, 0.36);
    fillLight.position.set(-4.5, 2.2, 2.0);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xe3be82, 0.85);
    rimLight.position.set(-1.8, 3.6, -4.4);
    scene.add(rimLight);

    // Compact dark obsidian turntable disc & subtle brass rim (dynamically scaled to model footprint)
    const floorDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.0, 1.05, 0.07, 48),
      new THREE.MeshStandardMaterial({
        color: 0x1a1714,
        roughness: 0.9,
        metalness: 0.08,
        envMapIntensity: 0.18,
      })
    );
    floorDisc.position.y = -0.035;
    floorDisc.receiveShadow = true;
    scene.add(floorDisc);

    const ringMesh = new THREE.Mesh(
      new THREE.TorusGeometry(1.0, 0.011, 8, 64),
      new THREE.MeshStandardMaterial({
        color: 0xc5a46d,
        roughness: 0.36,
        metalness: 0.82,
        envMapIntensity: 0.65,
        opacity: 0.55,
        transparent: true,
      })
    );
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = 0.003;
    scene.add(ringMesh);

    const shadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.0, 1.0),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.65,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.004;
    scene.add(shadowPlane);

    function applyCameraFit(preserveUserView: boolean) {
      if (!loadedModel) return;
      const fovRad = THREE.MathUtils.degToRad(camera.fov);
      // Reserve vertical margin for bottom collapsible control dock (~22%) & top badge
      const verticalUsableRatio = 0.66;
      const horizontalUsableRatio = 0.78;
      const halfTanV = Math.tan(fovRad / 2);
      const halfTanH = halfTanV * Math.max(camera.aspect, 0.45);
      const discRadius = floorDisc.scale.x;

      const spanW = Math.max(modelSize.x, modelSize.z, discRadius * 1.45);
      const spanH = Math.max(modelSize.y, 0.4);
      const fitHeight = spanH / (2 * halfTanV * verticalUsableRatio);
      const fitWidth = spanW / (2 * halfTanH * horizontalUsableRatio);
      const dist = Math.max(fitHeight, fitWidth) + spanW * 0.32;

      // Shift look-at target slightly downward so model + plinth sit cleanly above bottom dock
      const targetY = modelCenter.y - spanH * 0.14;
      defaultTargetRef.current.set(0, targetY, 0);
      defaultCamPosRef.current.set(dist * 0.56, targetY + dist * 0.34, dist * 0.88);

      controls.minDistance = Math.max(0.75, dist * 0.4);
      controls.maxDistance = Math.max(6.0, dist * 2.8);

      if (!preserveUserView) {
        camera.position.copy(defaultCamPosRef.current);
        controls.target.copy(defaultTargetRef.current);
        controls.update();
      }
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        timerId = window.setTimeout(cb, 24);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          timerId = window.setTimeout(poll, 8);
        } else {
          gl.deleteSync(sync);
          timerId = window.setTimeout(cb, 12);
        }
      };
      timerId = window.setTimeout(poll, 8);
    }

    function renderNow() {
      if (disposed || !loadedModel) return;
      controls.update();
      renderer.render(scene, camera);
    }

    function requestRender() {
      if (disposed || !loadedModel) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        renderNow();
        const done = () => {
          renderBusy = false;
          if (!disposed && (renderDirty || (!isSoftwareGl && controls.autoRotate))) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    requestRenderRef.current = requestRender;
    const handleControlsChange = () => {
      if (loadedModel) requestRender();
    };
    const handleControlsStart = () => {
      userInteracted = true;
      if (controls.autoRotate) {
        controls.autoRotate = false;
        setAutoRotate(false);
      }
    };
    controls.addEventListener('change', handleControlsChange);
    controls.addEventListener('start', handleControlsStart);

    const loader = new GLTFLoader();
    loader.load(
      glbPath,
      (gltf) => {
        if (disposed) {
          disposeObjectTree(gltf.scene);
          return;
        }
        const model = gltf.scene;
        let meshCount = 0;
        let triCount = 0;

        model.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (mesh.isMesh && mesh.geometry) {
            meshCount++;
            const pos = mesh.geometry.attributes.position;
            triCount += mesh.geometry.index
              ? mesh.geometry.index.count / 3
              : (pos?.count ?? 0) / 3;
            mesh.castShadow = !isSoftwareGl;
            mesh.receiveShadow = !isSoftwareGl;
          }
        });

        if (meshCount === 0) {
          setLoadState('error');
          setErrorMsg(
            isArRef.current
              ? 'تم تحميل الملف ولكن لا يحتوي على هندسة ثلاثية الأبعاد صالحة للعرض.'
              : 'The file loaded, but contains no 3D mesh geometry to display.'
          );
          return;
        }

        // Normalize scale to ~2.0 units on largest dimension, centered on X/Z and flush on Y=0
        _box.setFromObject(model);
        _box.getSize(_size);
        const maxDim = Math.max(_size.x, _size.y, _size.z, 0.001);
        const scale = 2.0 / maxDim;
        model.scale.setScalar(scale);
        model.updateMatrixWorld(true);

        _box.setFromObject(model);
        _box.getCenter(_center);
        model.position.x -= _center.x;
        model.position.z -= _center.z;
        model.position.y -= _box.min.y;
        model.updateMatrixWorld(true);

        _box.setFromObject(model);
        _box.getSize(modelSize);
        _box.getCenter(modelCenter);

        // Size turntable plinth, brass ring, and contact shadow neatly to model footprint
        const baseRadius = Math.max(Math.max(modelSize.x, modelSize.z) * 0.68 + 0.24, 0.95);
        floorDisc.scale.set(baseRadius, 1, baseRadius);
        ringMesh.scale.set(baseRadius * 0.99, baseRadius * 0.99, 1);
        const shadowSize = Math.max(modelSize.x, modelSize.z) * 1.4;
        shadowPlane.scale.set(shadowSize, shadowSize, 1);

        scene.add(model);
        loadedModel = model;

        // Avoid recursive requestRender inside applyCameraFit's controls.update()
        const prevBusy = renderBusy;
        renderBusy = true;
        applyCameraFit(false);

        if (!isSoftwareGl) {
          renderer.compile(scene, camera);
        }

        // Guarantee the VERY FIRST frame shown when loadState becomes 'ready' contains the model
        renderer.render(scene, camera);
        (renderer.getContext() as WebGL2RenderingContext).flush?.();
        renderBusy = prevBusy;
        renderDirty = false;

        setStats({ meshes: meshCount, triangles: Math.round(triCount) });
        setProgress(100);
        setLoadState('ready');
        if (!isSoftwareGl && controls.autoRotate) {
          requestRender();
        }
      },
      (evt) => {
        if (disposed) return;
        if (evt.total > 0) {
          setProgress(Math.min(99, Math.round((evt.loaded / evt.total) * 100)));
        }
      },
      () => {
        if (disposed) return;
        setLoadState('error');
        setErrorMsg(
          isArRef.current
            ? `تعذّر تحميل النموذج ثلاثي الأبعاد من المسار المحلي (${glbPath}). تأكد من وجود الملف وصلاحيته.`
            : `Could not load the 3D model from local path (${glbPath}). Please verify the file exists and is valid.`
        );
      }
    );

    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 200);
        const h = Math.max(entry.contentRect.height, 200);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        if (loadedModel) {
          applyCameraFit(userInteracted);
          renderer.render(scene, camera);
        }
      }
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(timerId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', handleControlsChange);
      controls.removeEventListener('start', handleControlsStart);
      controls.dispose();
      if (loadedModel) disposeObjectTree(loadedModel);
      floorDisc.geometry.dispose();
      (floorDisc.material as THREE.Material).dispose();
      ringMesh.geometry.dispose();
      (ringMesh.material as THREE.Material).dispose();
      shadowPlane.geometry.dispose();
      (shadowPlane.material as THREE.Material).dispose();
      shadowTex.dispose();
      envTarget.dispose();
      renderer.dispose();
      container.innerHTML = '';
      controlsRef.current = null;
      cameraRef.current = null;
    };
  }, [glbPath, retryToken]);

  const title = hall.modelSlot.modelTitle
    ? t(hall.modelSlot.modelTitle)
    : t(hall.modelSlot.plannedSubject);

  const kindLabel =
    modelKind === 'digital-scan'
      ? isAr
        ? 'مسح رقمي لقطعة أصلية'
        : 'Original Digital Scan'
      : isAr
        ? 'إعادة بناء تعليمية ثلاثية الأبعاد'
        : 'Educational 3D Reconstruction';

  return (
    <section
      aria-label={isAr ? 'عارض النموذج ثلاثي الأبعاد التفاعلي' : 'Interactive 3D Model Viewer'}
      className="relative bg-[#1b1a18] border border-[#C5A46D]/24 overflow-hidden"
    >
      <div className="flex flex-col lg:flex-row">
        {/* Interactive WebGL Viewport */}
        <div className="relative w-full lg:w-[62%] h-[360px] sm:h-[420px] lg:h-[460px] bg-[#161412] border-b lg:border-b-0 lg:border-e border-[#C5A46D]/18 select-none overflow-hidden">
          {/* Isolated WebGL mount container (no sibling HUD inside) */}
          <div
            ref={mountRef}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
            aria-label={title}
          />

          {/* Minimal Top Static Badge */}
          <div className="pointer-events-none absolute top-3 start-3 z-10 flex items-center gap-2 bg-[#151412]/88 border border-[#C5A46D]/28 px-3 py-1.5 text-[11px] text-[#F5F1E8]">
            <Box className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" />
            <span>{kindLabel}</span>
          </div>

          {/* Loading State */}
          {loadState === 'loading' && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#161412]/92 p-6 text-center gap-3">
              <Loader2 className="w-7 h-7 text-[#C5A46D] animate-spin" />
              <p className="text-sm text-[#F5F1E8]">
                {isAr ? 'جاري تحميل النموذج ثلاثي الأبعاد...' : 'Loading 3D model...'}
              </p>
              <div className="w-48 h-1 bg-[#2b2925] overflow-hidden">
                <div
                  className="h-full bg-[#C5A46D] transition-all duration-200"
                  style={{ width: `${Math.max(progress, 8)}%` }}
                />
              </div>
              <p className="text-[11px] text-[#9E9689] tabular-nums" dir="ltr">
                {progress}% · GLB
              </p>
            </div>
          )}

          {/* Error State */}
          {loadState === 'error' && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#161412] p-6 text-center gap-4">
              <AlertTriangle className="w-8 h-8 text-[#C5A46D]" />
              <div className="space-y-1 max-w-sm">
                <p className="text-sm font-semibold text-[#F5F1E8]">
                  {isAr ? 'تعذّر عرض النموذج ثلاثي الأبعاد' : 'Unable to Render 3D Model'}
                </p>
                <p className="text-xs text-[#D8C8A8]/85 leading-relaxed">{errorMsg}</p>
              </div>
              <button
                type="button"
                onClick={() => setRetryToken((n) => n + 1)}
                className="px-4 py-2 border border-[#C5A46D]/45 text-xs text-[#F5F1E8] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
              >
                {isAr ? 'إعادة المحاولة' : 'Retry Loading'}
              </button>
            </div>
          )}

          {/* Collapsible Compact Bottom Control Dock (no backdrop-filter over WebGL) */}
          {loadState === 'ready' && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center max-w-[94%]">
              <button
                type="button"
                onClick={() => setControlsExpanded((v) => !v)}
                className="mb-1 inline-flex items-center gap-1 bg-[#151412]/90 border border-[#C5A46D]/25 px-2.5 py-0.5 text-[10px] text-[#D8C8A8] hover:text-[#C5A46D] cursor-pointer"
                aria-expanded={controlsExpanded}
              >
                {controlsExpanded ? (
                  <ChevronDown className="w-3 h-3" />
                ) : (
                  <ChevronUp className="w-3 h-3" />
                )}
                <span>
                  {controlsExpanded
                    ? isAr
                      ? 'إخفاء الأدوات'
                      : 'Hide Controls'
                    : isAr
                      ? 'إظهار الأدوات'
                      : 'Show Controls'}
                </span>
              </button>

              {controlsExpanded && (
                <div className="flex items-center gap-1.5 bg-[#151412]/92 border border-[#C5A46D]/30 px-2.5 py-1.5">
                  <button
                    type="button"
                    onClick={() => setAutoRotate((v) => !v)}
                    aria-label={
                      autoRotate
                        ? isAr
                          ? 'إيقاف التدوير التلقائي'
                          : 'Pause rotation'
                        : isAr
                          ? 'تشغيل التدوير التلقائي'
                          : 'Resume rotation'
                    }
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] text-[#F5F1E8] hover:text-[#C5A46D] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {autoRotate ? (
                      <Pause className="w-3.5 h-3.5 text-[#C5A46D]" />
                    ) : (
                      <Play className="w-3.5 h-3.5 text-[#C5A46D]" />
                    )}
                    <span className="hidden sm:inline">
                      {autoRotate
                        ? isAr
                          ? 'إيقاف'
                          : 'Pause'
                        : isAr
                          ? 'تدوير'
                          : 'Rotate'}
                    </span>
                  </button>

                  <span className="w-px h-4 bg-[#C5A46D]/20" aria-hidden="true" />

                  <button
                    type="button"
                    onClick={() => handleZoom(0.8)}
                    aria-label={isAr ? 'تكبير النموذج' : 'Zoom in'}
                    className="p-1 text-[#F5F1E8] hover:text-[#C5A46D] transition-colors cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleZoom(1.25)}
                    aria-label={isAr ? 'تصغير النموذج' : 'Zoom out'}
                    className="p-1 text-[#F5F1E8] hover:text-[#C5A46D] transition-colors cursor-pointer"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>

                  <span className="w-px h-4 bg-[#C5A46D]/20" aria-hidden="true" />

                  <button
                    type="button"
                    onClick={handleResetView}
                    aria-label={isAr ? 'إعادة ضبط الكاميرا' : 'Reset camera view'}
                    className="inline-flex items-center gap-1 px-2 py-1 text-[11px] text-[#F5F1E8] hover:text-[#C5A46D] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-[#C5A46D]" />
                    <span className="hidden sm:inline">
                      {isAr ? 'إعادة الضبط' : 'Reset'}
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Educational Metadata & Transparency Sidebar */}
        <div className="flex-1 p-6 md:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#C5A46D]">
              <span>{isAr ? 'العرض ثلاثي الأبعاد التفاعلي' : 'Interactive 3D Exhibit'}</span>
              <span aria-hidden="true">·</span>
              <span dir="ltr">{hall.modelSlot.expectedFormat}</span>
            </div>

            <h3 className="text-xl md:text-2xl font-semibold text-[#F5F1E8] leading-snug">
              {title}
            </h3>

            {hall.modelSlot.modelDescription && (
              <p className="text-sm text-[#D8C8A8]/90 leading-relaxed">
                {t(hall.modelSlot.modelDescription)}
              </p>
            )}

            <p className="text-xs text-[#9E9689] leading-relaxed border-s-2 border-[#C5A46D]/45 ps-3">
              {modelKind === 'digital-scan'
                ? isAr
                  ? 'نموذج ممسوح رقمياً من قطعة متحفية أصلية.'
                  : 'Digitally scanned from an original museum object.'
                : isAr
                  ? 'تنبيه علمي: هذا نموذج هندسي تعليمي مبني برمجياً لاستكشاف الشكل والمقياس، وليس مسحاً رقمياً لقطعة أصلية.'
                  : 'Scientific notice: This is an educational procedural 3D reconstruction for exploring form and proportion, not a digital scan of an original artifact.'}
            </p>
          </div>

          <div className="border-t border-[#C5A46D]/16 pt-4 space-y-3 text-xs">
            {hall.modelSlot.materialSummary && (
              <div className="flex items-start gap-2.5">
                <Layers className="w-3.5 h-3.5 text-[#C5A46D] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#9E9689]">
                    {isAr ? 'الخامات المقترحة: ' : 'Represented Materials: '}
                  </span>
                  <span className="text-[#F5F1E8]">{t(hall.modelSlot.materialSummary)}</span>
                </div>
              </div>
            )}

            {hall.modelSlot.sourceCredit && (
              <p className="text-[#9E9689]">
                {isAr ? 'المصدر / الصنع: ' : 'Origin / Builder: '}
                <span className="text-[#D8C8A8]">{t(hall.modelSlot.sourceCredit)}</span>
              </p>
            )}

            <p className="text-[#9E9689]">
              {isAr ? 'التفاعل: ' : 'Controls: '}
              <span className="text-[#D8C8A8]">
                {isAr
                  ? 'اسحب للتدوير (بالفأرة أو اللمس) · عجلة التمرير أو الإصبعين للتكبير والتصغير'
                  : 'Drag to orbit (mouse or touch) · scroll or pinch to zoom'}
              </span>
            </p>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#C5A46D]/12 text-[11px] text-[#9E9689]">
              <span className="font-mono tabular-nums truncate" dir="ltr">
                {glbPath}
              </span>
              {stats && (
                <span className="tabular-nums shrink-0">
                  {isAr
                    ? `${stats.meshes} مجسّماً · ${stats.triangles.toLocaleString('en-US')} مثلثاً`
                    : `${stats.meshes} meshes · ${stats.triangles.toLocaleString('en-US')} triangles`}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
