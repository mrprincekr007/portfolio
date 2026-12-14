"use client";

import { useEffect, useRef } from "react";

export default function HeroScene() {
  const holderRef = useRef(null);

  useEffect(() => {
    const holder = holderRef.current;
    if (!holder) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      let THREE;
      try {
        THREE = await import("three");
      } catch {
        return;
      }
      if (disposed) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      } catch {
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      holder.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.z = 9;

      const geometryA = new THREE.IcosahedronGeometry(1.5, 1);
      const geometryB = new THREE.OctahedronGeometry(1.25, 0);
      const materialA = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        wireframe: true,
        transparent: true,
        opacity: 0.14,
      });
      const materialB = new THREE.MeshBasicMaterial({
        color: 0xf4e39c,
        wireframe: true,
        transparent: true,
        opacity: 0.18,
      });

      const meshA = new THREE.Mesh(geometryA, materialA);
      meshA.position.set(-4.6, 2.1, 0);
      const meshB = new THREE.Mesh(geometryB, materialB);
      meshB.position.set(4.6, 2.4, 0);
      scene.add(meshA, meshB);

      const resize = () => {
        const width = holder.clientWidth;
        const height = holder.clientHeight;
        if (!width || !height) return;
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      resize();

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(holder);

      let mx = 0;
      let my = 0;
      let tx = 0;
      let ty = 0;
      const onMove = (event) => {
        const rect = holder.getBoundingClientRect();
        tx = ((event.clientX - rect.left) / rect.width - 0.5) * 0.6;
        ty = ((event.clientY - rect.top) / rect.height - 0.5) * 0.4;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      let running = true;
      const visibility = new IntersectionObserver(
        ([entry]) => {
          running = entry.isIntersecting;
        },
        { threshold: 0 }
      );
      visibility.observe(holder);

      let raf = 0;
      let t = 0;
      const render = () => {
        raf = requestAnimationFrame(render);
        if (!running) return;
        t += 0.004;
        mx += (tx - mx) * 0.05;
        my += (ty - my) * 0.05;
        meshA.rotation.x = t * 0.6;
        meshA.rotation.y = t * 0.9;
        meshB.rotation.x = -t * 0.8;
        meshB.rotation.y = t * 0.5;
        camera.position.x = mx * 2.2;
        camera.position.y = -my * 1.4;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      };

      if (reduced) {
        renderer.render(scene, camera);
      } else {
        render();
      }

      cleanup = () => {
        cancelAnimationFrame(raf);
        visibility.disconnect();
        resizeObserver.disconnect();
        window.removeEventListener("pointermove", onMove);
        geometryA.dispose();
        geometryB.dispose();
        materialA.dispose();
        materialB.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === holder) {
          holder.removeChild(renderer.domElement);
        }
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div className="hero-scene" ref={holderRef} aria-hidden="true" />;
}
