import { useEffect, useRef } from "react";

export function WebGLBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lightweightViewport = window.matchMedia("(max-width: 720px)").matches;
    if (prefersReduced || lightweightViewport) return undefined;

    let disposed = false;
    let renderer;
    let geometry;
    let material;
    let raf = 0;
    let resize = () => {};

    async function init() {
      const THREE = await import("three");
      if (disposed || !mount.isConnected) return;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(mount.clientWidth, mount.clientHeight);
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, mount.clientWidth / mount.clientHeight, 0.1, 100);
      camera.position.z = 8;

      const count = 180;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);

      for (let i = 0; i < count; i += 1) {
        const row = Math.floor(i / 18);
        positions[i * 3] = (i % 18) * 0.95 - 8;
        positions[i * 3 + 1] = row * 0.45 - 2.5;
        positions[i * 3 + 2] = Math.sin(i) * 1.3;
        const red = i % 9 === 0;
        colors[i * 3] = red ? 0.95 : 0.2;
        colors[i * 3 + 1] = red ? 0.04 : 0.42;
        colors[i * 3 + 2] = red ? 0.05 : 0.95;
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      material = new THREE.PointsMaterial({
        size: 0.035,
        vertexColors: true,
        transparent: true,
        opacity: 0.55,
        depthWrite: false,
      });

      const points = new THREE.Points(geometry, material);
      points.rotation.z = -0.08;
      scene.add(points);

      const render = (time) => {
        if (disposed) return;
        const elapsed = time * 0.001;
        points.position.x = Math.sin(elapsed * 0.28) * 0.35;
        points.position.y = Math.cos(elapsed * 0.2) * 0.18;
        points.rotation.y = Math.sin(elapsed * 0.18) * 0.1;
        renderer.render(scene, camera);
        raf = requestAnimationFrame(render);
      };

      resize = () => {
        const width = mount.clientWidth;
        const height = mount.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };

      window.addEventListener("resize", resize);
      raf = requestAnimationFrame(render);
    }

    init();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      geometry?.dispose();
      material?.dispose();
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  return <div className="webgl-bg" ref={mountRef} aria-hidden="true" />;
}
