(() => {
  const container = document.getElementById("canvas-container");
  const loader = document.getElementById("loader");
  const partTitle = document.getElementById("part-title");
  const partDesc = document.getElementById("part-desc");
  const partSpecs = document.getElementById("part-specs");
  const toggleRotate = document.getElementById("toggle-rotate");
  const toggleWireframe = document.getElementById("toggle-wireframe");
  const buttons = document.querySelectorAll(".camera-bar button");
  const hoverLabel = document.getElementById("hover-label");
  const bottomTitle = document.getElementById("bottom-title");
  const bottomText = document.getElementById("bottom-text");

  // Scene & Camera
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(18, 16, 20);

  // Renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  // Controls
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 8;
  controls.maxDistance = 48;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.25;

  // Studio Lighting
  scene.add(new THREE.AmbientLight(0xdde6f0, 0.65));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
  keyLight.position.set(18, 28, 16);
  keyLight.castShadow = true;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x88b4ff, 0.65);
  fillLight.position.set(-20, 12, -16);
  scene.add(fillLight);

  const bottomLight = new THREE.DirectionalLight(0xffeedd, 0.85);
  bottomLight.position.set(0, -24, 6);
  scene.add(bottomLight);

  // Build 3D Motherboard
  const { root, interactiveMeshes } = buildMotherboard();
  scene.add(root);

  // Camera Presets matching the 7 PDF reference views
  const VIEWS = {
    iso:          { pos: [18, 16, 20],   target: [0, 0, 0] },
    top:          { pos: [0, 29, 0.01],  target: [0, 0, 0] },
    bottom:       { pos: [0, -29, 0.01], target: [0, 0, 0] },
    rear:         { pos: [-26, 3.2, 0],  target: [-6, 0.5, 0] },
    front:        { pos: [26, 6.5, 0],   target: [4, 0.5, 0] },
    left:         { pos: [0, 5.5, 27],   target: [0, 0.5, 3] },
    right:        { pos: [0, 5.5, -27],  target: [0, 0.5, -3] },
    angle_bottom: { pos: [-16, -15, 16], target: [0, 0, 0] }
  };

  let targetCamPos = null;
  let targetLookAt = null;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const v = VIEWS[btn.dataset.view];
      if (v) {
        controls.autoRotate = false;
        toggleRotate.checked = false;
        targetCamPos = new THREE.Vector3(...v.pos);
        targetLookAt = new THREE.Vector3(...v.target);
      }
    });
  });

  toggleRotate.addEventListener("change", (e) => {
    controls.autoRotate = e.target.checked;
  });

  toggleWireframe.addEventListener("change", (e) => {
    const wf = e.target.checked;
    root.traverse((obj) => {
      if (obj.isMesh) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => (m.wireframe = wf));
        } else if (obj.material) {
          obj.material.wireframe = wf;
        }
      }
    });
  });

  // Raycaster for Interactive Component Inspection
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  // Mouse hover for labels
  window.addEventListener("mousemove", (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    if (hits.length > 0) {
      const key = hits[0].object.userData.partKey;
      const info = window.COMPONENT_INFO[key];
      if (info) {
        hoverLabel.textContent = info.title;
        hoverLabel.style.left = e.clientX + "px";
        hoverLabel.style.top = (e.clientY + 20) + "px";
        hoverLabel.classList.add("visible");
        document.body.style.cursor = "pointer";

        // Update bottom description panel
        bottomTitle.textContent = info.title;
        bottomText.textContent = info.desc;
      }
    } else {
      hoverLabel.classList.remove("visible");
      document.body.style.cursor = "default";

      // Reset bottom description panel
      bottomTitle.textContent = "Hover over a component";
      bottomText.textContent = "Move your mouse over any motherboard component to see its details here.";
    }
  });

  window.addEventListener("click", (e) => {
    if (e.target.closest(".inspector-panel") || e.target.closest(".camera-bar")) return;
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(interactiveMeshes, false);
    if (hits.length > 0) {
      const key = hits[0].object.userData.partKey;
      const info = window.COMPONENT_INFO[key];
      if (info) {
        partTitle.textContent = info.title;
        partDesc.textContent = info.desc;
        partSpecs.innerHTML = info.specs
          .map(([l, v]) => `<div class="spec-item"><span class="label">${l}</span><span class="val">${v}</span></div>`)
          .join("");
      }
    }
  });

  // Resize Handler
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Animation Loop
  function animate() {
    requestAnimationFrame(animate);
    if (targetCamPos && targetLookAt) {
      camera.position.lerp(targetCamPos, 0.08);
      controls.target.lerp(targetLookAt, 0.08);
      if (camera.position.distanceTo(targetCamPos) < 0.08) {
        targetCamPos = null;
        targetLookAt = null;
      }
    }
    controls.update();
    renderer.render(scene, camera);
  }

  animate();
  setTimeout(() => loader.classList.add("hidden"), 400);
})();
