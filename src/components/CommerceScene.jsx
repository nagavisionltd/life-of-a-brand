import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CommerceScene() {
  const host = useRef(null);
  useEffect(() => {
    const root = host.current;
    if (!root) return;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      root.classList.add('scene-fallback');
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(root.clientWidth, root.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    root.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, root.clientWidth / root.clientHeight, .1, 100);
    camera.position.set(0, 1.7, 9.8);
    const ambient = new THREE.AmbientLight(0xffffff, 2.1);
    scene.add(ambient);
    const key = new THREE.DirectionalLight(0xffffff, 3);
    key.position.set(-3, 6, 7);
    scene.add(key);

    const group = new THREE.Group();
    scene.add(group);
    const mat = (color, roughness = .48, metalness = .08) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
    const dark = mat('#17191f', .28, .35);
    const silver = mat('#d8dbe2', .26, .65);
    const screen = mat('#3157e8', .34);
    const white = mat('#f7f5ef', .48);
    const coral = mat('#ff7147');
    const lime = mat('#d9f36a');
    const laptop = new THREE.Group();
    group.add(laptop);

    const base = new THREE.Mesh(new THREE.BoxGeometry(5.15, .16, 3.05), silver);
    base.position.set(-.25, -.95, 0);
    laptop.add(base);
    const keyboard = new THREE.Mesh(new THREE.BoxGeometry(4.3, .025, 1.55), dark);
    keyboard.position.set(-.25, -.855, -.15);
    laptop.add(keyboard);
    const display = new THREE.Mesh(new THREE.BoxGeometry(5.05, 3.25, .16), dark);
    display.position.set(-.25, .78, -1.35);
    laptop.add(display);
    const displayFace = new THREE.Mesh(new THREE.PlaneGeometry(4.78, 2.98), screen);
    displayFace.position.set(-.25, .78, -1.255);
    laptop.add(displayFace);

    const topBar = new THREE.Mesh(new THREE.BoxGeometry(4.45, .11, .025), white);
    topBar.position.set(-.25, 2.05, -1.23);
    laptop.add(topBar);
    const heroPanel = new THREE.Mesh(new THREE.BoxGeometry(2.05, 1.35, .035), coral);
    heroPanel.position.set(-1.35, .78, -1.21);
    laptop.add(heroPanel);
    const heroAccent = new THREE.Mesh(new THREE.BoxGeometry(1.25, .12, .04), lime);
    heroAccent.position.set(-1.55, .68, -1.17);
    laptop.add(heroAccent);
    for (let i = 0; i < 3; i++) {
      const tile = new THREE.Mesh(new THREE.BoxGeometry(.7, .9, .04), white);
      tile.position.set(.15 + i * .82, .72, -1.2);
      laptop.add(tile);
      const tileImage = new THREE.Mesh(new THREE.BoxGeometry(.56, .43, .035), i === 1 ? lime : coral);
      tileImage.position.set(.15 + i * .82, .83, -1.165);
      laptop.add(tileImage);
    }
    for (let i = 0; i < 4; i++) {
      const keycap = new THREE.Mesh(new THREE.BoxGeometry(.68, .025, .22), silver);
      keycap.position.set(-1.9 + (i % 4) * 1.1, -.83, -.1 + Math.floor(i / 4) * .3);
      laptop.add(keycap);
    }

    const phone = new THREE.Group();
    phone.position.set(2.55, -.2, 1.25);
    phone.rotation.set(-.08, -.3, -.08);
    group.add(phone);
    const phoneBody = new THREE.Mesh(new THREE.BoxGeometry(1.18, 2.35, .16), dark);
    phone.add(phoneBody);
    const phoneFace = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 2.16), white);
    phoneFace.position.z = .09;
    phone.add(phoneFace);
    const phoneHeader = new THREE.Mesh(new THREE.BoxGeometry(.78, .48, .025), coral);
    phoneHeader.position.set(0, .65, .11);
    phone.add(phoneHeader);
    const phoneProduct = new THREE.Mesh(new THREE.BoxGeometry(.72, .72, .025), lime);
    phoneProduct.position.set(0, -.1, .11);
    phone.add(phoneProduct);
    const phoneButton = new THREE.Mesh(new THREE.BoxGeometry(.76, .18, .025), screen);
    phoneButton.position.set(0, -.72, .11);
    phone.add(phoneButton);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.65, .012, 8, 120), new THREE.MeshBasicMaterial({ color: '#d9f36a', transparent: true, opacity: .8 }));
    ring.rotation.x = 1.12;
    ring.position.y = -.2;
    group.add(ring);
    group.rotation.y = -.24;
    group.rotation.x = -.06;

    const resize = () => {
      if (!root.clientWidth || !root.clientHeight) return;
      camera.aspect = root.clientWidth / root.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(root.clientWidth, root.clientHeight);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(root);
    const render = () => renderer.render(scene, camera);
    renderer.setAnimationLoop(render);
    const tween = gsap.to(group.rotation, {
      y: .18, x: .035, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 1 }
    });
    const float = gsap.to(phone.position, { y: -.02, duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      float.kill();
      observer.disconnect();
      renderer.setAnimationLoop(null);
      scene.traverse(obj => {
        obj.geometry?.dispose();
        if (obj.material) (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach(m => m.dispose());
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);
  return <div className="commerce-scene" ref={host} aria-label="Three-dimensional laptop and phone showing an online store" role="img"><div className="scene-label">ONE BRAND. EVERY SCREEN.</div><div className="scene-caption">DESIGNED TO CONNECT.</div></div>;
}
