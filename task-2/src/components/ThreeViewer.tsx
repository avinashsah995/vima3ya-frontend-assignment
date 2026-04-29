import { useEffect, useRef, useState } from 'react';

export default function ThreeViewer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loadingMsg, setLoadingMsg] = useState('Loading three.js...');

  useEffect(() => {
    let disposed = false;
    let renderer: any;
    let scene: any;
    let camera: any;

    async function init() {
      if (!containerRef.current) return;

      const THREE = await import('three');
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
      const { DRACOLoader } = await import('three/examples/jsm/loaders/DRACOLoader.js');
      const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');

      if (disposed) return;

      setLoadingMsg('Initializing Scene...');

      scene = new THREE.Scene();
      scene.background = new THREE.Color('#111827');

      camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.set(0, 2, 5);

      renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(window.devicePixelRatio);
      containerRef.current.appendChild(renderer.domElement);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
      scene.add(ambientLight);

      const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
      directionalLight.position.set(5, 5, 5);
      scene.add(directionalLight);

      setLoadingMsg('Loading model via DRACO...');

      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');

      const loader = new GLTFLoader();
      loader.setDRACOLoader(dracoLoader);

      const start = performance.now();

      loader.load(
        '/model-compressed.glb',
        (gltf: any) => {
          if (disposed) return;
          console.log(`Model loaded in ${(performance.now() - start).toFixed(2)}ms`);
          setLoadingMsg('');

          const model = gltf.scene;

          const box = new THREE.Box3().setFromObject(model);
          const center = box.getCenter(new THREE.Vector3());
          model.position.x += (model.position.x - center.x);
          model.position.y += (model.position.y - center.y);
          model.position.z += (model.position.z - center.z);

          scene.add(model);

          const size = box.getSize(new THREE.Vector3());
          const maxDim = Math.max(size.x, size.y, size.z);
          const fov = camera.fov * (Math.PI / 180);
          let cameraZ = Math.abs(maxDim / 2 / Math.tan(fov / 2));
          cameraZ *= 2.5;
          camera.position.set(0, cameraZ / 2, cameraZ);
          controls.update();
        },
        (xhr: any) => {
          if (xhr.lengthComputable && xhr.total > 0) {
            const percent = (xhr.loaded / xhr.total) * 100;
            setLoadingMsg(`Loading model... ${Math.round(percent)}%`);
          } else {
            setLoadingMsg(`Loading model... ${(xhr.loaded / 1024 / 1024).toFixed(2)}MB`);
          }
        },
        (error: any) => {
          console.error('An error happened', error);
          setLoadingMsg('Error loading model');
        }
      );

      const animate = () => {
        if (disposed) return;
        requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, camera);
      };

      animate();

      const handleResize = () => {
        if (disposed || !camera || !renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);

        scene.traverse((object: any) => {
          if (!object.isMesh) return;
          if (object.geometry) object.geometry.dispose();
          if (object.material) {
            if (Array.isArray(object.material)) {
              object.material.forEach((mat: any) => mat.dispose());
            } else {
              object.material.dispose();
            }
          }
        });

        renderer.dispose();
        dracoLoader.dispose();
      };
    }

    let cleanupFn: (() => void) | undefined;
    init().then(cleanup => {
      cleanupFn = cleanup;
    });

    return () => {
      disposed = true;
      if (cleanupFn) cleanupFn();
      if (renderer && containerRef.current && renderer.domElement) {
        if (containerRef.current.contains(renderer.domElement)) {
          containerRef.current.removeChild(renderer.domElement);
        }
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      {loadingMsg && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900 z-10">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-white text-lg font-medium">{loadingMsg}</p>
        </div>
      )}
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}
