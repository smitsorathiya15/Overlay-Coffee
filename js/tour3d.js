/**
 * Overlay Coffee — 3D Cafe Tour Engine (Three.js & WebGL)
 * Abstract Geometric Silhouettes, Dynamic Lighting & Scroll Camera Trajectory
 */

class OverlayTour3D {
  constructor() {
    this.container = document.getElementById('webgl-container');
    this.canvas = document.getElementById('webgl-canvas');
    if (!this.container || !this.canvas) return;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.isOrbitActive = false;

    this.lights = {};
    this.materials = {};
    this.objects = {};
    this.particles = [];
    this.floatingBeans = [];

    this.currentStopIndex = 0;
    this.scrollProgress = 0;
    this.targetProgress = 0;
    this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    this.clock = new THREE.Clock();

    // 8 Tour Stops Camera Trajectory Points [x, y, z] and LookAt [x, y, z]
    this.stops = [
      {
        id: 1,
        title: "Street Entrance & Laneway",
        subtitle: "320 Little Lonsdale Street",
        desc: "Step through the sleek charcoal facade into Melbourne’s quiet coffee sanctuary. Soft morning light reflects off clean glass and timber.",
        features: ["Charcoal Steel Framing", "Illuminated Signage", "Melbourne Laneway Vibe"],
        img: "assets/images/overlay-front.png",
        camPos: new THREE.Vector3(0, 1.8, 12),
        camLook: new THREE.Vector3(0, 1.5, 0),
        lightColor: 0xffeedb,
        lightIntensity: 1.1,
        bgTheme: "light-theme-morning"
      },
      {
        id: 2,
        title: "Espresso Bar & Extraction",
        subtitle: "Precision Engineering",
        desc: "Custom matte white espresso machine calibrated to exacting pressure profiles, extracting signature single origins and house blends.",
        features: ["La Marzocco Silhouette", "Steam Infusion", "Acmecups Ceramic"],
        img: "assets/images/overlay-interior.png",
        camPos: new THREE.Vector3(-2.8, 1.4, 3.2),
        camLook: new THREE.Vector3(-1.4, 1.1, 0.4),
        lightColor: 0xffd29d,
        lightIntensity: 1.4,
        bgTheme: "light-theme-golden"
      },
      {
        id: 3,
        title: "Roastery & Coffee Prep",
        subtitle: "Slow Brew Ritual",
        desc: "Dedicated pour-over station with Hario V60 drippers, mineral-balanced brew water, and single-origin micro-lots.",
        features: ["Hario V60 Cones", "Acaia Precision Scale", "Single Origin Showcase"],
        img: "assets/images/pourover-prep.jpg",
        camPos: new THREE.Vector3(2.4, 1.4, 2.0),
        camLook: new THREE.Vector3(1.1, 1.05, -0.2),
        lightColor: 0xf5bf82,
        lightIntensity: 1.3,
        bgTheme: "light-theme-golden"
      },
      {
        id: 4,
        title: "Seating & Architectural Interior",
        subtitle: "Minimalist Stillness",
        desc: "The signature suspended ceiling canopy casts a soft diffused warm glow over minimalist bench seating and clean white surfaces.",
        features: ["Floating Lightbox Canopy", "Travertine & Timber", "Acoustic Warmth"],
        img: "assets/images/overlay-interior.png",
        camPos: new THREE.Vector3(3.2, 1.7, -1.8),
        camLook: new THREE.Vector3(0.2, 1.2, -2.4),
        lightColor: 0xfff4e6,
        lightIntensity: 1.2,
        bgTheme: "light-theme-morning"
      },
      {
        id: 5,
        title: "Pastry Counter & Canelés",
        subtitle: "Artisan Bakery",
        desc: "Crisp caramelized Bordeaux Canelés, Basque burnt cheesecake, and delicate pastries baked fresh daily to pair with coffee.",
        features: ["Bordeaux Canelés", "Basque Molten Cake", "Marble Display Plinths"],
        img: "assets/images/overlay-counter.png",
        camPos: new THREE.Vector3(-0.9, 1.3, 1.1),
        camLook: new THREE.Vector3(-0.6, 0.95, -0.6),
        lightColor: 0xe8a86b,
        lightIntensity: 1.5,
        bgTheme: "light-theme-golden"
      },
      {
        id: 6,
        title: "Outdoor Courtyard",
        subtitle: "Melbourne Open-Air Vibe",
        desc: "Dappled sunlight through the laneway canopy, green potted foliage, and relaxed outdoor seating for leisurely mornings.",
        features: ["Bluestone Pavers", "Lush Greenery", "Open Sky Sunlight"],
        img: "assets/images/courtyard.jpg",
        camPos: new THREE.Vector3(0, 2.0, -8.5),
        camLook: new THREE.Vector3(0, 1.4, -13.0),
        lightColor: 0xfff0d8,
        lightIntensity: 1.3,
        bgTheme: "light-theme-morning"
      },
      {
        id: 7,
        title: "Barista Latte Art Pour",
        subtitle: "Silky Velvet Texture",
        desc: "Micro-foamed textured milk poured with delicate control into golden rich espresso crema, crafting signature tulip motifs.",
        features: ["Velvety Microfoam", "Tulip & Rosetta Art", "Stoneware Cup"],
        img: "assets/images/latte-pour.jpg",
        camPos: new THREE.Vector3(-1.3, 1.15, 0.7),
        camLook: new THREE.Vector3(-1.3, 0.95, 0.2),
        lightColor: 0xffd9a6,
        lightIntensity: 1.5,
        bgTheme: "light-theme-golden"
      },
      {
        id: 8,
        title: "Coffee Bean Close-Up",
        subtitle: "Terroir & Roast Character",
        desc: "High-altitude Ethiopian and Colombian heirloom beans, roasted lightly to preserve vibrant floral aromas and fruity sweetness.",
        features: ["Washed & Natural Lots", "Light Omni Roast", "Direct Trade Sourcing"],
        img: "assets/images/coffee-beans.jpg",
        camPos: new THREE.Vector3(0.6, 1.05, -0.7),
        camLook: new THREE.Vector3(0.6, 0.9, -1.3),
        lightColor: 0xd4874c,
        lightIntensity: 1.6,
        bgTheme: "light-theme-night"
      }
    ];

    this.initThree();
    this.initTextures();
    this.createMaterials();
    this.buildArchitecture();
    this.createLighting();
    this.createParticles();
    this.setupEvents();
    this.isAutoFlying = false;
    this.autoFlySpeed = 0.0007;
    this.animate();
  }

  initThree() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xfcf9f5);
    this.scene.fog = new THREE.FogExp2(0xfcf9f5, 0.022);

    const aspect = window.innerWidth / window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(45, aspect, 0.1, 120);
    this.camera.position.copy(this.stops[0].camPos);
    this.camera.lookAt(this.stops[0].camLook);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: "high-performance",
      alpha: false
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
  }

  initTextures() {
    this.textureLoader = new THREE.TextureLoader();
    this.textures = {};

    const loadTex = (key, url) => {
      const tex = this.textureLoader.load(url, () => {
        if (this.renderer && this.scene && this.camera) {
          this.renderer.render(this.scene, this.camera);
        }
      });
      tex.encoding = THREE.sRGBEncoding;
      this.textures[key] = tex;
      return tex;
    };

    loadTex('front', 'assets/images/overlay-front.png');
    loadTex('interior', 'assets/images/overlay-interior.png');
    loadTex('counter', 'assets/images/overlay-counter.png');
    loadTex('sign', 'assets/images/overlay-sign.png');
    loadTex('courtyard', 'assets/images/courtyard.jpg');
    loadTex('pourover', 'assets/images/pourover-prep.jpg');
    loadTex('latte', 'assets/images/latte-pour.jpg');
    loadTex('beans', 'assets/images/coffee-beans.jpg');
  }

  createMaterials() {
    this.materials.matteCharcoal = new THREE.MeshStandardMaterial({
      color: 0x222224,
      roughness: 0.55,
      metalness: 0.25
    });

    this.materials.cleanWhite = new THREE.MeshStandardMaterial({
      color: 0xfaf8f5,
      roughness: 0.3,
      metalness: 0.05
    });

    this.materials.lightOak = new THREE.MeshStandardMaterial({
      color: 0xd6bf9f,
      roughness: 0.65,
      metalness: 0.0
    });

    this.materials.warmTravertine = new THREE.MeshStandardMaterial({
      color: 0xe6ddd0,
      roughness: 0.8,
      metalness: 0.02
    });

    this.materials.espressoSteel = new THREE.MeshStandardMaterial({
      color: 0xf5f5f5,
      roughness: 0.18,
      metalness: 0.9
    });

    this.materials.brassGold = new THREE.MeshStandardMaterial({
      color: 0xc47a47,
      roughness: 0.25,
      metalness: 0.8
    });

    this.materials.glass = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.32,
      roughness: 0.08,
      metalness: 0.1,
      transmission: 0.92,
      ior: 1.52
    });

    this.materials.canopyGlow = new THREE.MeshStandardMaterial({
      color: 0xfff8ee,
      emissive: 0xffe8cc,
      emissiveIntensity: 0.75,
      roughness: 0.2
    });

    // Reference photo textured materials
    this.materials.frontFacade = new THREE.MeshStandardMaterial({
      map: this.textures.front,
      roughness: 0.45,
      metalness: 0.1,
      side: THREE.DoubleSide
    });

    this.materials.interiorWall = new THREE.MeshStandardMaterial({
      map: this.textures.interior,
      roughness: 0.4,
      metalness: 0.05,
      side: THREE.DoubleSide
    });

    this.materials.counterFront = new THREE.MeshStandardMaterial({
      map: this.textures.counter,
      roughness: 0.5,
      metalness: 0.1,
      side: THREE.DoubleSide
    });

    this.materials.signLogo = new THREE.MeshStandardMaterial({
      map: this.textures.sign,
      emissive: 0xfff6ec,
      emissiveMap: this.textures.sign,
      emissiveIntensity: 0.9,
      roughness: 0.2
    });

    this.materials.courtyardBackdrop = new THREE.MeshStandardMaterial({
      map: this.textures.courtyard,
      roughness: 0.6,
      side: THREE.DoubleSide
    });

    this.materials.pouroverPhoto = new THREE.MeshStandardMaterial({
      map: this.textures.pourover,
      roughness: 0.4,
      side: THREE.DoubleSide
    });

    this.materials.lattePhoto = new THREE.MeshStandardMaterial({
      map: this.textures.latte,
      roughness: 0.35,
      side: THREE.DoubleSide
    });

    this.materials.beansPhoto = new THREE.MeshStandardMaterial({
      map: this.textures.beans,
      roughness: 0.4,
      side: THREE.DoubleSide
    });

    this.materials.roastedBean = new THREE.MeshStandardMaterial({
      color: 0x3d2314,
      roughness: 0.4,
      metalness: 0.2
    });

    this.materials.pastryCrust = new THREE.MeshStandardMaterial({
      color: 0x4a2711,
      roughness: 0.55,
      metalness: 0.05
    });
  }

  buildArchitecture() {
    const cafeGroup = new THREE.Group();

    // 0. Seamless Panoramic Environment Backdrop Curved Cylinder (Merges reference scenes in 3D)
    const panoGeo = new THREE.CylinderGeometry(28, 28, 18, 36, 1, true, -Math.PI * 0.75, Math.PI * 1.5);
    const panoCanvas = document.createElement('canvas');
    panoCanvas.width = 2048;
    panoCanvas.height = 1024;
    const panoCtx = panoCanvas.getContext('2d');
    
    // Warm ambient architectural atmospheric backdrop
    const grad = panoCtx.createLinearGradient(0, 0, 0, 1024);
    grad.addColorStop(0, '#f2ece4');
    grad.addColorStop(0.5, '#fcf8f3');
    grad.addColorStop(1, '#ebe0d1');
    panoCtx.fillStyle = grad;
    panoCtx.fillRect(0, 0, 2048, 1024);

    const panoTex = new THREE.CanvasTexture(panoCanvas);
    const panoMat = new THREE.MeshBasicMaterial({
      map: panoTex,
      side: THREE.BackSide,
      transparent: true,
      opacity: 0.85
    });
    const panoMesh = new THREE.Mesh(panoGeo, panoMat);
    panoMesh.position.set(0, 7, -2);
    cafeGroup.add(panoMesh);

    // 1. Floor (Warm timber & polished microcement with realistic grain)
    const floorGeo = new THREE.PlaneGeometry(30, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xf1ebe0,
      roughness: 0.45,
      metalness: 0.08
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    cafeGroup.add(floor);

    // 2. Facade Framing & Realistic Storefront (Entrance from overlay-front.png)
    const facadeWallGeo = new THREE.BoxGeometry(14, 4.8, 0.25);
    const facadeWall = new THREE.Mesh(facadeWallGeo, this.materials.matteCharcoal);
    facadeWall.position.set(0, 2.4, 7.5);
    facadeWall.castShadow = true;
    cafeGroup.add(facadeWall);

    // Real Storefront Photo Facade Panel
    const frontPhotoGeo = new THREE.PlaneGeometry(9.6, 4.4);
    const frontPhotoMesh = new THREE.Mesh(frontPhotoGeo, this.materials.frontFacade);
    frontPhotoMesh.position.set(0, 2.3, 7.64);
    cafeGroup.add(frontPhotoMesh);

    // Glass storefront window layer
    const glassWindowGeo = new THREE.PlaneGeometry(9.8, 4.4);
    const glassWindow = new THREE.Mesh(glassWindowGeo, this.materials.glass);
    glassWindow.position.set(0, 2.3, 7.66);
    cafeGroup.add(glassWindow);

    // Circular Illuminated "Overlay." Sign with reference texture
    const signGeo = new THREE.CylinderGeometry(0.58, 0.58, 0.08, 32);
    const sign = new THREE.Mesh(signGeo, this.materials.signLogo);
    sign.rotation.x = Math.PI / 2;
    sign.position.set(-2.8, 3.0, 7.72);
    cafeGroup.add(sign);

    // 3. The Iconic Floating Ceiling Lightbox Canopy (Overlay interior reference)
    const canopyFrameGeo = new THREE.BoxGeometry(7.2, 0.35, 10.5);
    const canopyFrame = new THREE.Mesh(canopyFrameGeo, this.materials.cleanWhite);
    canopyFrame.position.set(0, 3.8, 0);
    canopyFrame.castShadow = true;
    cafeGroup.add(canopyFrame);

    const canopyLightGeo = new THREE.PlaneGeometry(6.6, 9.8);
    const canopyLightMesh = new THREE.Mesh(canopyLightGeo, this.materials.canopyGlow);
    canopyLightMesh.rotation.x = Math.PI / 2;
    canopyLightMesh.position.set(0, 3.61, 0);
    cafeGroup.add(canopyLightMesh);

    // 4. Interior Architectural Feature Wall (overlay-interior.png mapped)
    const interiorPhotoGeo = new THREE.PlaneGeometry(10.5, 4.5);
    const interiorPhotoMesh = new THREE.Mesh(interiorPhotoGeo, this.materials.interiorWall);
    interiorPhotoMesh.position.set(0, 2.35, -5.8);
    interiorPhotoMesh.castShadow = true;
    interiorPhotoMesh.receiveShadow = true;
    cafeGroup.add(interiorPhotoMesh);

    // 5. Main Service Bar Counter & Pastry Display (overlay-counter.png mapped)
    const mainBarGeo = new THREE.BoxGeometry(5.6, 1.0, 1.5);
    const mainBar = new THREE.Mesh(mainBarGeo, this.materials.cleanWhite);
    mainBar.position.set(-0.6, 0.5, 0.6);
    mainBar.castShadow = true;
    mainBar.receiveShadow = true;
    cafeGroup.add(mainBar);

    // Photo-textured counter front fascia
    const counterPhotoGeo = new THREE.PlaneGeometry(5.4, 0.95);
    const counterPhotoMesh = new THREE.Mesh(counterPhotoGeo, this.materials.counterFront);
    counterPhotoMesh.position.set(-0.6, 0.5, 1.36);
    cafeGroup.add(counterPhotoMesh);

    // Return Bar
    const returnBarGeo = new THREE.BoxGeometry(1.5, 1.0, 4.0);
    const returnBar = new THREE.Mesh(returnBarGeo, this.materials.cleanWhite);
    returnBar.position.set(-2.6, 0.5, -1.8);
    returnBar.castShadow = true;
    returnBar.receiveShadow = true;
    cafeGroup.add(returnBar);

    // 6. Espresso Machine & Grinders
    const espressoMachineGeo = new THREE.BoxGeometry(1.4, 0.65, 0.75);
    const espressoMachine = new THREE.Mesh(espressoMachineGeo, this.materials.cleanWhite);
    espressoMachine.position.set(-1.8, 1.32, 0.6);
    espressoMachine.castShadow = true;
    cafeGroup.add(espressoMachine);

    // Group heads & portafilters
    const groupHeadGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.18, 16);
    for (let i = -0.32; i <= 0.32; i += 0.32) {
      const groupHead = new THREE.Mesh(groupHeadGeo, this.materials.espressoSteel);
      groupHead.position.set(-1.8 + i, 1.1, 0.98);
      cafeGroup.add(groupHead);
    }

    // Grinders
    const grinderGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.8, 16);
    const grinder1 = new THREE.Mesh(grinderGeo, this.materials.matteCharcoal);
    grinder1.position.set(-2.7, 1.4, 0.6);
    const grinder2 = new THREE.Mesh(grinderGeo, this.materials.cleanWhite);
    grinder2.position.set(-2.7, 1.4, 1.25);
    cafeGroup.add(grinder1);
    cafeGroup.add(grinder2);

    // 7. V60 Pour-Over Station with Photo Art Stand
    const dripStandGeo = new THREE.BoxGeometry(0.9, 0.06, 0.4);
    const dripStand = new THREE.Mesh(dripStandGeo, this.materials.matteCharcoal);
    dripStand.position.set(1.1, 1.03, 0.5);
    cafeGroup.add(dripStand);

    const pouroverPhotoGeo = new THREE.PlaneGeometry(1.8, 1.2);
    const pouroverPhotoMesh = new THREE.Mesh(pouroverPhotoGeo, this.materials.pouroverPhoto);
    pouroverPhotoMesh.position.set(1.8, 1.7, 0.1);
    pouroverPhotoMesh.rotation.y = -Math.PI / 8;
    cafeGroup.add(pouroverPhotoMesh);

    const v60ConeGeo = new THREE.ConeGeometry(0.15, 0.22, 16, 1, true);
    const v60Cone = new THREE.Mesh(v60ConeGeo, this.materials.glass);
    v60Cone.position.set(1.1, 1.22, 0.5);
    cafeGroup.add(v60Cone);

    const carafeGeo = new THREE.CylinderGeometry(0.09, 0.15, 0.24, 16);
    const carafe = new THREE.Mesh(carafeGeo, this.materials.glass);
    carafe.position.set(1.1, 1.1, 0.5);
    cafeGroup.add(carafe);

    // 8. Pastry Counter Plinths & Canelés
    const pastryPlinthGeo = new THREE.BoxGeometry(1.6, 0.08, 0.85);
    const pastryPlinth = new THREE.Mesh(pastryPlinthGeo, this.materials.warmTravertine);
    pastryPlinth.position.set(-0.4, 1.04, 0.5);
    cafeGroup.add(pastryPlinth);

    const caneleGeo = new THREE.CylinderGeometry(0.045, 0.05, 0.09, 12);
    for (let x = -0.3; x <= 0.3; x += 0.15) {
      for (let z = -0.12; z <= 0.12; z += 0.12) {
        const canele = new THREE.Mesh(caneleGeo, this.materials.pastryCrust);
        canele.position.set(-0.4 + x, 1.12, 0.5 + z);
        canele.castShadow = true;
        cafeGroup.add(canele);
      }
    }

    // 9. Seating Bench & Timber Niche
    const benchGeo = new THREE.BoxGeometry(0.7, 0.48, 6.5);
    const bench = new THREE.Mesh(benchGeo, this.materials.lightOak);
    bench.position.set(3.5, 0.24, -1.0);
    bench.castShadow = true;
    bench.receiveShadow = true;
    cafeGroup.add(bench);

    // 10. Latte Art Ceramic Cup (Photorealistic Latte Pour Art)
    const cupGroup = new THREE.Group();
    const cupGeo = new THREE.CylinderGeometry(0.25, 0.17, 0.24, 24);
    const cupMesh = new THREE.Mesh(cupGeo, this.materials.warmTravertine);
    cupMesh.position.y = 0.12;
    cupGroup.add(cupMesh);

    const latteSurfaceGeo = new THREE.CircleGeometry(0.23, 24);
    const latteSurface = new THREE.Mesh(latteSurfaceGeo, this.materials.lattePhoto);
    latteSurface.rotation.x = -Math.PI / 2;
    latteSurface.position.y = 0.236;
    cupGroup.add(latteSurface);

    cupGroup.position.set(-1.3, 1.0, 0.2);
    cafeGroup.add(cupGroup);
    this.objects.cup = cupGroup;

    // 11. Floating 3D Roasted Coffee Beans with Photo Texture Macro
    const beanGeo = new THREE.SphereGeometry(0.085, 16, 12);
    beanGeo.scale(1.4, 0.8, 0.9);

    const beansBackdropGeo = new THREE.PlaneGeometry(1.6, 1.1);
    const beansBackdrop = new THREE.Mesh(beansBackdropGeo, this.materials.beansPhoto);
    beansBackdrop.position.set(0.6, 1.5, -1.8);
    cafeGroup.add(beansBackdrop);

    this.floatingBeans = [];
    for (let i = 0; i < 20; i++) {
      const beanMesh = new THREE.Mesh(beanGeo, this.materials.roastedBean);
      const angle = (i / 20) * Math.PI * 2;
      const radius = 0.45 + Math.random() * 0.55;
      beanMesh.position.set(
        0.6 + Math.cos(angle) * radius,
        0.9 + Math.random() * 0.45,
        -1.3 + Math.sin(angle) * radius
      );
      beanMesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      beanMesh.userData = {
        baseY: beanMesh.position.y,
        speed: 0.5 + Math.random() * 0.8,
        rotSpeed: 0.01 + Math.random() * 0.02
      };
      cafeGroup.add(beanMesh);
      this.floatingBeans.push(beanMesh);
    }

    // 12. Outdoor Courtyard Panorama Wall
    const courtyardPhotoGeo = new THREE.PlaneGeometry(16, 6.0);
    const courtyardPhotoMesh = new THREE.Mesh(courtyardPhotoGeo, this.materials.courtyardBackdrop);
    courtyardPhotoMesh.position.set(0, 3.0, -14.5);
    cafeGroup.add(courtyardPhotoMesh);

    // Courtyard timber table
    const tableGeo = new THREE.CylinderGeometry(0.7, 0.7, 0.06, 24);
    const table = new THREE.Mesh(tableGeo, this.materials.lightOak);
    table.position.set(0, 0.76, -11.5);
    cafeGroup.add(table);

    this.scene.add(cafeGroup);
    this.objects.cafeGroup = cafeGroup;
  }

  createLighting() {
    // 1. Ambient Fill
    this.lights.ambient = new THREE.AmbientLight(0xfcf5ec, 0.85);
    this.scene.add(this.lights.ambient);

    // 2. Directional Sun
    this.lights.sun = new THREE.DirectionalLight(0xffeedb, 1.3);
    this.lights.sun.position.set(7, 14, 11);
    this.lights.sun.castShadow = true;
    this.lights.sun.shadow.mapSize.width = 1024;
    this.lights.sun.shadow.mapSize.height = 1024;
    this.lights.sun.shadow.bias = -0.001;
    this.scene.add(this.lights.sun);

    // 3. Canopy Downlight
    this.lights.canopy = new THREE.PointLight(0xfff0db, 1.9, 14);
    this.lights.canopy.position.set(0, 3.4, 0);
    this.lights.canopy.castShadow = true;
    this.scene.add(this.lights.canopy);

    // 4. Counter Accent Spot
    this.lights.spotCounter = new THREE.SpotLight(0xffc58a, 2.4, 9, Math.PI / 4, 0.4);
    this.lights.spotCounter.position.set(-1.5, 3.2, 1.6);
    this.lights.spotCounter.target.position.set(-1.5, 0.9, 0.5);
    this.scene.add(this.lights.spotCounter);
    this.scene.add(this.lights.spotCounter.target);

    // 5. Dynamic Hero Point
    this.lights.heroPoint = new THREE.PointLight(0xd99a5e, 1.1, 7);
    this.lights.heroPoint.position.set(0, 1.5, 5);
    this.scene.add(this.lights.heroPoint);
  }

  createParticles() {
    const steamGeo = new THREE.BufferGeometry();
    const particleCount = 80;
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3 + 0] = -1.8 + (Math.random() - 0.5) * 0.45;
      positions[i * 3 + 1] = 1.1 + Math.random() * 0.9;
      positions[i * 3 + 2] = 0.6 + (Math.random() - 0.5) * 0.45;
    }

    steamGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const steamMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.07,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending
    });

    this.steamParticles = new THREE.Points(steamGeo, steamMat);
    this.scene.add(this.steamParticles);
  }

  setLightingTheme(theme) {
    document.body.classList.remove('light-theme-morning', 'light-theme-golden', 'light-theme-night', 'light-theme-wireframe');
    document.body.classList.add(`light-theme-${theme}`);

    switch (theme) {
      case 'morning':
        this.scene.background.set(0xfcf9f5);
        this.scene.fog.color.set(0xfcf9f5);
        this.lights.ambient.color.set(0xfcf5ec);
        this.lights.ambient.intensity = 0.85;
        this.lights.sun.color.set(0xffeedb);
        this.lights.sun.intensity = 1.3;
        this.lights.canopy.color.set(0xfff0db);
        this.toggleWireframe(false);
        break;

      case 'golden':
        this.scene.background.set(0xf6ede0);
        this.scene.fog.color.set(0xf6ede0);
        this.lights.ambient.color.set(0xf8dcb8);
        this.lights.ambient.intensity = 0.75;
        this.lights.sun.color.set(0xf5a356);
        this.lights.sun.intensity = 1.9;
        this.lights.canopy.color.set(0xffb86b);
        this.toggleWireframe(false);
        break;

      case 'night':
        this.scene.background.set(0x191614);
        this.scene.fog.color.set(0x191614);
        this.lights.ambient.color.set(0x403126);
        this.lights.ambient.intensity = 0.38;
        this.lights.sun.color.set(0xc47a47);
        this.lights.sun.intensity = 0.65;
        this.lights.canopy.color.set(0xff9944);
        this.lights.canopy.intensity = 2.5;
        this.toggleWireframe(false);
        break;

      case 'wireframe':
        this.scene.background.set(0x11161d);
        this.scene.fog.color.set(0x11161d);
        this.lights.ambient.color.set(0x4488bb);
        this.lights.ambient.intensity = 0.95;
        this.toggleWireframe(true);
        break;
    }
  }

  toggleWireframe(isWire) {
    Object.values(this.materials).forEach(mat => {
      if (mat) mat.wireframe = isWire;
    });
  }

  jumpToStop(stopIdx) {
    if (stopIdx < 0 || stopIdx >= this.stops.length) return;
    const tourSection = document.getElementById('tour');
    if (tourSection) {
      const rect = tourSection.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const tourTop = rect.top + scrollTop;
      const tourHeight = tourSection.scrollHeight - window.innerHeight;
      const targetY = tourTop + (stopIdx / (this.stops.length - 1)) * Math.max(tourHeight, 1);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  }

  startAutoTour() {
    this.isAutoFlying = true;
  }

  stopAutoTour() {
    this.isAutoFlying = false;
  }

  toggleAutoTour() {
    this.isAutoFlying = !this.isAutoFlying;
    return this.isAutoFlying;
  }

  updateScroll() {
    if (this.isAutoFlying) return;
    const tourSection = document.getElementById('tour');
    if (!tourSection) return;

    const rect = tourSection.getBoundingClientRect();
    const tourTop = rect.top + window.scrollY;
    const tourHeight = tourSection.scrollHeight - window.innerHeight;
    
    if (window.scrollY < tourTop) {
      this.targetProgress = 0;
    } else if (window.scrollY > tourTop + tourHeight) {
      this.targetProgress = 1;
    } else {
      this.targetProgress = Math.min(Math.max((window.scrollY - tourTop) / tourHeight, 0), 1);
    }
  }

  setupEvents() {
    window.addEventListener('resize', () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      this.camera.aspect = width / height;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(width, height);
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      this.mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    window.addEventListener('scroll', () => {
      this.updateScroll();
    }, { passive: true });
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const delta = this.clock.getDelta();
    const time = this.clock.getElapsedTime();

    // If auto flying cinematic mode is on, increment progress automatically
    if (this.isAutoFlying) {
      this.targetProgress += this.autoFlySpeed;
      if (this.targetProgress > 1.0) {
        this.targetProgress = 0.0;
      }
      this.scrollProgress = this.targetProgress;
    } else {
      this.scrollProgress += (this.targetProgress - this.scrollProgress) * 0.08;
    }

    // Mouse parallax damping
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;

    // Determine current stop index & interpolation
    const totalStops = this.stops.length;
    const rawIndex = this.scrollProgress * (totalStops - 1);
    const currIndex = Math.min(Math.floor(rawIndex), totalStops - 2);
    const localT = rawIndex - currIndex;

    const stopA = this.stops[currIndex];
    const stopB = this.stops[currIndex + 1];

    if (stopA && stopB && !this.isOrbitActive) {
      // Lerp camera position and lookAt along trajectory
      const camPos = new THREE.Vector3().lerpVectors(stopA.camPos, stopB.camPos, localT);
      const camLook = new THREE.Vector3().lerpVectors(stopA.camLook, stopB.camLook, localT);

      // Add gentle mouse parallax tilt
      camPos.x += this.mouse.x * 0.35;
      camPos.y += -this.mouse.y * 0.2;

      this.camera.position.copy(camPos);
      this.camera.lookAt(camLook);

      // Update dynamic lighting to match current stop
      const targetLightColor = new THREE.Color(stopA.lightColor).lerp(new THREE.Color(stopB.lightColor), localT);
      this.lights.heroPoint.color.copy(targetLightColor);
      this.lights.heroPoint.position.set(camLook.x, camLook.y + 0.8, camLook.z + 0.5);

      // Trigger UI updates if stop changed
      const activeIdx = Math.round(rawIndex);
      if (activeIdx !== this.currentStopIndex) {
        this.currentStopIndex = activeIdx;
        if (window.onTourStopChanged) {
          window.onTourStopChanged(this.stops[activeIdx], activeIdx);
        }
      }
    }

    // Animate steam particles
    if (this.steamParticles) {
      const pos = this.steamParticles.geometry.attributes.position.array;
      for (let i = 0; i < pos.length / 3; i++) {
        pos[i * 3 + 1] += 0.006;
        pos[i * 3 + 0] += Math.sin(time * 2 + i) * 0.001;
        if (pos[i * 3 + 1] > 2.2) {
          pos[i * 3 + 1] = 1.1;
        }
      }
      this.steamParticles.geometry.attributes.position.needsUpdate = true;
    }

    // Animate floating coffee beans
    this.floatingBeans.forEach((bean, idx) => {
      bean.position.y = bean.userData.baseY + Math.sin(time * bean.userData.speed + idx) * 0.05;
      bean.rotation.y += bean.userData.rotSpeed;
      bean.rotation.x += bean.userData.rotSpeed * 0.5;
    });

    this.renderer.render(this.scene, this.camera);
  }
}

// Instantiate after DOM loaded
document.addEventListener('DOMContentLoaded', () => {
  window.Overlay3D = new OverlayTour3D();
});