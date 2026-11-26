import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface BoboPet3DProps {
  isWaving: boolean;
  isChatOpen: boolean;
}

const BoboPet3D = ({ isWaving, isChatOpen }: BoboPet3DProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wavingRef = useRef(isWaving);
  const chatOpenRef = useRef(isChatOpen);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    wavingRef.current = isWaving;
  }, [isWaving]);

  useEffect(() => {
    chatOpenRef.current = isChatOpen;
  }, [isChatOpen]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const size = 112;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    container.innerHTML = '';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 30);
    camera.position.set(0, 0.15, 5.15);
    camera.lookAt(0, -0.02, 0);

    // Track geometries & materials for clean disposal
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // --- Studio 3-Point Lighting ---
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(2.5, 4.0, 4.5);
    scene.add(keyLight);

    const indigoRim = new THREE.PointLight(0x6366f1, 5.5, 12);
    indigoRim.position.set(-2.8, 1.2, 1.8);
    scene.add(indigoRim);

    const violetRim = new THREE.PointLight(0xc084fc, 5.0, 12);
    violetRim.position.set(2.8, 1.8, -1.5);
    scene.add(violetRim);

    const underGlow = new THREE.PointLight(0x818cf8, 2.8, 6);
    underGlow.position.set(0, -2.1, 1.0);
    scene.add(underGlow);

    // --- Shared Glossy Materials ---
    const shellMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x1e264a,
        metalness: 0.35,
        roughness: 0.18,
        clearcoat: 0.95,
        clearcoatRoughness: 0.14,
      })
    );

    const accentMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x6366f1,
        emissive: 0x4f46e5,
        emissiveIntensity: 0.55,
        metalness: 0.3,
        roughness: 0.22,
        clearcoat: 0.8,
      })
    );

    const visorMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x070a17,
        metalness: 0.82,
        roughness: 0.06,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
      })
    );

    const eyeLeftMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x818cf8,
        emissive: 0x818cf8,
        emissiveIntensity: 1.9,
        roughness: 0.15,
      })
    );

    const eyeRightMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xa78bfa,
        emissive: 0xa78bfa,
        emissiveIntensity: 1.9,
        roughness: 0.15,
      })
    );

    const catchlightMat = trackMat(
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );

    const innerEarMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xa855f7,
        emissive: 0x7c3aed,
        emissiveIntensity: 0.85,
        roughness: 0.3,
      })
    );

    const blushMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xc084fc,
        emissive: 0xa855f7,
        emissiveIntensity: 0.7,
        transparent: true,
        opacity: 0.65,
      })
    );

    // --- Root Floating Character Group ---
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // --- Torso ---
    const torso = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.62, 32, 32)), shellMat);
    torso.scale.set(0.98, 0.92, 0.88);
    torso.position.set(0, -0.56, 0);
    rootGroup.add(torso);

    // Glowing Chest Core Ring
    const chestRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.17, 0.032, 16, 32)),
      accentMat
    );
    chestRing.position.set(0, -0.52, 0.53);
    rootGroup.add(chestRing);

    const chestGem = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.08, 16, 16)),
      eyeRightMat
    );
    chestGem.position.set(0, -0.52, 0.54);
    rootGroup.add(chestGem);

    // Cute Floating Feet Pads
    const footGeo = trackGeo(new THREE.SphereGeometry(0.18, 20, 20));
    const leftFoot = new THREE.Mesh(footGeo, shellMat);
    leftFoot.scale.set(1.0, 0.65, 1.25);
    leftFoot.position.set(-0.3, -1.08, 0.14);
    rootGroup.add(leftFoot);

    const rightFoot = new THREE.Mesh(footGeo, shellMat);
    rightFoot.scale.set(1.0, 0.65, 1.25);
    rightFoot.position.set(0.3, -1.08, 0.14);
    rootGroup.add(rightFoot);

    // Subtle Floating Levitation Ring Underneath
    const hoverRingMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x818cf8,
        transparent: true,
        opacity: 0.4,
      })
    );
    const hoverRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(0.56, 0.02, 12, 48)),
      hoverRingMat
    );
    hoverRing.rotation.x = Math.PI / 2;
    hoverRing.position.set(0, -1.32, 0);
    scene.add(hoverRing);

    // --- Articulated 3D Head (Tracks Cursor!) ---
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.32, 0);
    rootGroup.add(headGroup);

    const headMesh = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.76, 36, 36)),
      shellMat
    );
    headMesh.scale.set(1.12, 0.94, 0.96);
    headGroup.add(headMesh);

    // Glossy Obsidian Visor Faceplate
    const visor = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.68, 32, 24)),
      visorMat
    );
    visor.scale.set(1.04, 0.72, 0.52);
    visor.position.set(0, -0.02, 0.39);
    headGroup.add(visor);

    // Expressive Glowing 3D Eyes
    const eyeGeo = trackGeo(new THREE.SphereGeometry(0.115, 20, 20));
    const catchGeo = trackGeo(new THREE.SphereGeometry(0.038, 12, 12));

    const leftEyeGroup = new THREE.Group();
    leftEyeGroup.position.set(-0.27, 0.02, 0.72);
    const leftEyeMesh = new THREE.Mesh(eyeGeo, eyeLeftMat);
    leftEyeMesh.scale.set(1.0, 1.08, 0.6);
    const leftCatch = new THREE.Mesh(catchGeo, catchlightMat);
    leftCatch.position.set(0.04, 0.04, 0.06);
    leftEyeGroup.add(leftEyeMesh, leftCatch);
    headGroup.add(leftEyeGroup);

    const rightEyeGroup = new THREE.Group();
    rightEyeGroup.position.set(0.27, 0.02, 0.72);
    const rightEyeMesh = new THREE.Mesh(eyeGeo, eyeRightMat);
    rightEyeMesh.scale.set(1.0, 1.08, 0.6);
    const rightCatch = new THREE.Mesh(catchGeo, catchlightMat);
    rightCatch.position.set(0.04, 0.04, 0.06);
    rightEyeGroup.add(rightEyeMesh, rightCatch);
    headGroup.add(rightEyeGroup);

    // Cute Little Glowing Nose / Smile Accent
    const nose = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.042, 14, 14)),
      catchlightMat
    );
    nose.scale.set(1.2, 0.7, 0.7);
    nose.position.set(0, -0.1, 0.75);
    headGroup.add(nose);

    // Soft Cheek Blushes
    const cheekGeo = trackGeo(new THREE.SphereGeometry(0.065, 14, 14));
    const leftCheek = new THREE.Mesh(cheekGeo, blushMat);
    leftCheek.scale.set(1.2, 0.65, 0.4);
    leftCheek.position.set(-0.42, -0.11, 0.65);
    const rightCheek = new THREE.Mesh(cheekGeo, blushMat);
    rightCheek.scale.set(1.2, 0.65, 0.4);
    rightCheek.position.set(0.42, -0.11, 0.65);
    headGroup.add(leftCheek, rightCheek);

    // Sculpted 3D Cat/Fox Ears
    const outerEarGeo = trackGeo(new THREE.ConeGeometry(0.28, 0.58, 24));
    const innerEarGeo = trackGeo(new THREE.ConeGeometry(0.15, 0.36, 18));

    const leftEarGroup = new THREE.Group();
    leftEarGroup.position.set(-0.54, 0.64, -0.02);
    leftEarGroup.rotation.set(0.08, 0, 0.38);
    const leftOuterEar = new THREE.Mesh(outerEarGeo, shellMat);
    const leftInnerEar = new THREE.Mesh(innerEarGeo, innerEarMat);
    leftInnerEar.position.set(0, -0.02, 0.11);
    leftEarGroup.add(leftOuterEar, leftInnerEar);
    headGroup.add(leftEarGroup);

    const rightEarGroup = new THREE.Group();
    rightEarGroup.position.set(0.54, 0.64, -0.02);
    rightEarGroup.rotation.set(0.08, 0, -0.38);
    const rightOuterEar = new THREE.Mesh(outerEarGeo, shellMat);
    const rightInnerEar = new THREE.Mesh(innerEarGeo, innerEarMat);
    rightInnerEar.position.set(0, -0.02, 0.11);
    rightEarGroup.add(rightOuterEar, rightInnerEar);
    headGroup.add(rightEarGroup);

    // Floating AI Crystal Gem on Top of Head
    const crystal = new THREE.Mesh(
      trackGeo(new THREE.OctahedronGeometry(0.12, 0)),
      eyeRightMat
    );
    crystal.position.set(0, 0.94, 0);
    headGroup.add(crystal);

    // --- Articulated 3D Left Waving Paw ---
    const leftArmPivot = new THREE.Group();
    leftArmPivot.position.set(-0.62, -0.36, 0.12);
    rootGroup.add(leftArmPivot);

    const armGeo = trackGeo(new THREE.CapsuleGeometry(0.135, 0.32, 12, 20));
    const leftArm = new THREE.Mesh(armGeo, shellMat);
    leftArm.position.set(0, -0.22, 0);
    leftArmPivot.add(leftArm);

    const leftPawPad = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.085, 16, 16)),
      innerEarMat
    );
    leftPawPad.position.set(0, -0.38, 0.08);
    leftArmPivot.add(leftPawPad);

    // --- Resting 3D Right Paw ---
    const rightArmPivot = new THREE.Group();
    rightArmPivot.position.set(0.62, -0.38, 0.12);
    rootGroup.add(rightArmPivot);

    const rightArm = new THREE.Mesh(armGeo, shellMat);
    rightArm.position.set(0, -0.22, 0);
    rightArmPivot.add(rightArm);

    const rightPawPad = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.08, 16, 16)),
      accentMat
    );
    rightPawPad.position.set(0, -0.38, 0.08);
    rightArmPivot.add(rightPawPad);

    // --- Curved 3D Swishing Cat Tail ---
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0.32, -0.78, -0.45);
    rootGroup.add(tailPivot);

    const tailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.42, 0.12, -0.15),
      new THREE.Vector3(0.7, 0.5, 0.05),
      new THREE.Vector3(0.58, 0.88, 0.18),
    ]);
    const tailMesh = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(tailCurve, 24, 0.075, 12, false)),
      accentMat
    );
    const tailTip = new THREE.Mesh(
      trackGeo(new THREE.SphereGeometry(0.105, 16, 16)),
      eyeRightMat
    );
    tailTip.position.set(0.58, 0.88, 0.18);
    tailPivot.add(tailMesh, tailTip);

    // --- Cursor Tracking State ---
    const targetLook = { x: 0, y: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = THREE.MathUtils.clamp((e.clientX - cx) / (window.innerWidth * 0.65), -1, 1);
      const ny = THREE.MathUtils.clamp((e.clientY - cy) / (window.innerHeight * 0.65), -1, 1);
      targetLook.x = nx;
      targetLook.y = ny;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // --- Natural Blink Timer ---
    let nextBlinkTime = 2.5 + Math.random() * 2.5;
    let blinkProgress = 0;
    let isBlinkingNow = false;

    const clock = new THREE.Clock();
    let animId = 0;

    const animate = () => {
      animId = window.requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      if (!prefersReduced) {
        // Gentle 3D floating bob
        rootGroup.position.y = Math.sin(t * 2.4) * 0.09;
        hoverRing.scale.setScalar(0.95 + Math.sin(t * 2.4) * 0.08);
        hoverRingMat.opacity = 0.3 + Math.sin(t * 2.4) * 0.12;

        // Smooth 3D head look-at cursor (or look gently forward when chat is open)
        const goalY = chatOpenRef.current ? -0.18 : targetLook.x * 0.58;
        const goalX = chatOpenRef.current ? -0.08 : targetLook.y * 0.34;
        headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, goalY, dt * 6);
        headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, goalX, dt * 6);
        rootGroup.rotation.y = THREE.MathUtils.lerp(rootGroup.rotation.y, goalY * 0.32, dt * 4);

        // Spinning floating AI gem
        crystal.rotation.y = t * 1.8;
        crystal.position.y = 0.94 + Math.sin(t * 3.4) * 0.04;

        // Playful 3D tail wag
        tailPivot.rotation.z = Math.sin(t * 3.2) * 0.22;
        tailPivot.rotation.y = Math.cos(t * 2.1) * 0.18;

        // Subtle ear perk
        leftEarGroup.rotation.z = 0.38 + Math.sin(t * 2.0) * 0.04;
        rightEarGroup.rotation.z = -0.38 - Math.sin(t * 2.0 + 0.5) * 0.04;

        // Articulated 3D waving left paw!
        if (wavingRef.current) {
          const waveZ = -2.25 + Math.sin(t * 14) * 0.42;
          leftArmPivot.rotation.z = THREE.MathUtils.lerp(leftArmPivot.rotation.z, waveZ, dt * 12);
          leftArmPivot.rotation.x = THREE.MathUtils.lerp(leftArmPivot.rotation.x, -0.35, dt * 10);
        } else {
          const idleZ = -0.22 + Math.sin(t * 2.4) * 0.06;
          leftArmPivot.rotation.z = THREE.MathUtils.lerp(leftArmPivot.rotation.z, idleZ, dt * 6);
          leftArmPivot.rotation.x = THREE.MathUtils.lerp(leftArmPivot.rotation.x, 0, dt * 6);
        }
        rightArmPivot.rotation.z = 0.22 - Math.sin(t * 2.4) * 0.06;

        // Natural blinking
        if (!isBlinkingNow && t >= nextBlinkTime) {
          isBlinkingNow = true;
          blinkProgress = 0;
        }
        if (isBlinkingNow) {
          blinkProgress += dt * 11;
          const blinkScale = Math.max(0.1, Math.abs(Math.cos(blinkProgress * Math.PI)));
          leftEyeGroup.scale.y = blinkScale;
          rightEyeGroup.scale.y = blinkScale;
          if (blinkProgress >= 1) {
            isBlinkingNow = false;
            leftEyeGroup.scale.y = 1;
            rightEyeGroup.scale.y = 1;
            nextBlinkTime = t + 2.6 + Math.random() * 3.0;
          }
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="w-full h-full rounded-full bg-[#111730] border-2 border-primary/50 flex items-center justify-center text-indigo-300 font-display font-bold text-sm">
        AI
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-full h-full select-none pointer-events-none"
      aria-hidden="true"
    />
  );
};

export default BoboPet3D;
