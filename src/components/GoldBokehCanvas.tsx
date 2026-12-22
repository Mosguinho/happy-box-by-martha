import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Ambient golden bokeh particle field inspired by the warm fairy lights
 * inside the Happy Box by Martha keepsake boxes.
 * Pauses automatically outside viewport / hidden tab / reduced-motion and degrades gracefully without WebGL.
 */
export function GoldBokehCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let rafId = 0;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let disposed = false;

    try {
      const scene = new THREE.Scene();
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 8;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      // Soft radial glow texture for warm fairy-light bokeh
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
        grad.addColorStop(0, 'rgba(255, 232, 178, 0.95)');
        grad.addColorStop(0.35, 'rgba(207, 166, 88, 0.55)');
        grad.addColorStop(0.75, 'rgba(200, 90, 66, 0.14)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);
      }
      const texture = new THREE.CanvasTexture(canvas);

      const count = width < 768 ? 42 : 76;
      const positions = new Float32Array(count * 3);
      const speeds = new Float32Array(count);
      const phases = new Float32Array(count);

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 18;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
        speeds[i] = 0.08 + Math.random() * 0.18;
        phases[i] = Math.random() * Math.PI * 2;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        size: width < 768 ? 0.42 : 0.55,
        map: texture,
        transparent: true,
        opacity: 0.68,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      const pointer = { x: 0, y: 0 };
      const handlePointerMove = (e: PointerEvent) => {
        pointer.x = (e.clientX / window.innerWidth - 0.5) * 0.5;
        pointer.y = (e.clientY / window.innerHeight - 0.5) * 0.35;
      };
      window.addEventListener('pointermove', handlePointerMove, { passive: true });

      const handleResize = () => {
        if (!renderer || !container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', handleResize);

      const observer = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      observer.observe(container);

      const handleVisibility = () => {
        isTabActive = !document.hidden;
      };
      document.addEventListener('visibilitychange', handleVisibility);

      const clock = new THREE.Clock();

      const tick = () => {
        if (disposed || !renderer) return;
        rafId = requestAnimationFrame(tick);
        if (!isVisible || !isTabActive) return;

        const elapsed = clock.getElapsedTime();
        const attr = geometry.getAttribute('position') as THREE.BufferAttribute;
        const arr = attr.array as Float32Array;

        for (let i = 0; i < count; i++) {
          arr[i * 3 + 1] += speeds[i] * 0.008;
          arr[i * 3] += Math.sin(elapsed * 0.4 + phases[i]) * 0.002;
          if (arr[i * 3 + 1] > 5.4) {
            arr[i * 3 + 1] = -5.4;
          }
        }
        attr.needsUpdate = true;

        camera.position.x += (pointer.x - camera.position.x) * 0.03;
        camera.position.y += (-pointer.y - camera.position.y) * 0.03;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      };

      tick();

      return () => {
        disposed = true;
        cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('visibilitychange', handleVisibility);
        observer.disconnect();
        geometry.dispose();
        material.dispose();
        texture.dispose();
        renderer?.dispose();
        if (renderer?.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      // Fallback silently if WebGL is unavailable; static warm radial glow remains visible.
      if (renderer) {
        renderer.dispose();
      }
      return undefined;
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 72% 38%, rgba(207,166,88,0.16) 0%, rgba(200,90,66,0.06) 28%, rgba(14,12,10,0) 64%), radial-gradient(circle at 18% 82%, rgba(207,166,88,0.09) 0%, rgba(14,12,10,0) 45%)',
      }}
    />
  );
}
