/**
 * Procedural 3D POWERX ZS H81 V3.1 Motherboard Builder
 * Modeled closely after the 7-angle visual reference PDF.
 */

window.COMPONENT_INFO = {
  pcb: {
    title: "POWERX ZS H81 V3.1 PCB",
    desc: "Compact dark brown-black Micro-ATX PCB with diagonal silver-white CPU keep-out markings, mounting holes, copper trace routing, and through-hole solder joints on the underside.",
    specs: [
      ["Form Factor", "Micro-ATX (~170 × 190 mm)"],
      ["PCB Finish", "Dark Brown-Black Matte"],
      ["Mounting Holes", "6 × Reinforced Gold/Silver"],
      ["Silkscreen", "POWERX™ / ZS H81 V3.1"]
    ]
  },
  cpu_socket: {
    title: "LGA 1150 CPU Socket & Retention",
    desc: "Central metal retention frame with spring-loaded tension lever and black protective plastic PnP cap labeled REMOVE. Reinforced by a brushed steel X-plate on the underside.",
    specs: [
      ["Socket Type", "LGA 1150"],
      ["Retention", "Stainless Steel ILM + Lever"],
      ["Backplate", "Full Steel Underside Plate"],
      ["Cover", "Removable Black Cap"]
    ]
  },
  ram_slots: {
    title: "Dual DDR3 DIMM Slots",
    desc: "Two black 240-pin DDR3 memory slots mounted vertically along the right edge with cream-white locking latches on both ends.",
    specs: [
      ["Slots", "2 × 240-pin DDR3"],
      ["Color", "Black Body / Cream Latches"],
      ["Architecture", "Dual-Channel Support"],
      ["Location", "Right Edge (Power Side)"]
    ]
  },
  chipset: {
    title: "H81 Chipset Heatsink",
    desc: "Black anodized aluminum finned heatsink secured with two spring-loaded push pins directly above the PCIe x16 slot.",
    specs: [
      ["Chipset", "Intel H81 Express"],
      ["Cooling", "Passive Finned Heatsink"],
      ["Finish", "Matte Black Aluminum"],
      ["Mounting", "2 × Spring Push Pins"]
    ]
  },
  m2_slot: {
    title: "M.2 NVMe Storage Slot",
    desc: "High-speed M.2 socket positioned between the CPU retention area and PCIe x1 slot, with metal mounting standoffs for NVMe SSDs.",
    specs: [
      ["Interface", "M.2 (Key M)"],
      ["Standoffs", "2242 / 2260 / 2280 Ready"],
      ["Placement", "Center-Left Midboard"],
      ["Reinforcement", "Metal Latch Screw"]
    ]
  },
  pcie_x16: {
    title: "PCIe x16 Expansion Slot",
    desc: "Full-length black PCI Express x16 graphics card slot along the lower edge with a cream-white rear retention clip.",
    specs: [
      ["Lanes", "PCIe x16"],
      ["Color", "Black / Cream Latch"],
      ["Primary Use", "Dedicated Graphics Card"],
      ["Companion", "1 × PCIe x1 Slot"]
    ]
  },
  vrm: {
    title: "VRM Power Delivery Stage",
    desc: "Multi-phase CPU power delivery featuring solid grey SMD chokes, aluminum solid-state capacitors, and MOSFET arrays along the left of the CPU socket.",
    specs: [
      ["Inductors", "Grey Ferrite Chokes (R60)"],
      ["Capacitors", "Silver/Black Solid-State"],
      ["CPU Power", "4-Pin ATX 12V Header"],
      ["Cooling", "Airflow Over VRM Stage"]
    ]
  },
  cpu_power: {
    title: "4-Pin CPU Power Connector",
    desc: "ATX 12V CPU power connector providing 12V power to the CPU VRM.",
    specs: [
      ["Connector", "4-Pin ATX 12V"],
      ["Voltage", "12V DC"],
      ["Location", "Top-Left"],
      ["Pins", "2 × 12V, 2 × Ground"]
    ]
  },
  io_panel: {
    title: "Rear I/O Connectivity Stack",
    desc: "Complete rear edge port stack including dual USB 2.0, HDMI, blue VGA (D-Sub), another USB 2.0 stack, dual blue USB 3.0, RJ45 Ethernet, and a 3-in-1 Pink/Green/Blue audio tower.",
    specs: [
      ["Video Out", "1 × HDMI, 1 × VGA (Blue)"],
      ["USB Ports", "4 × USB 2.0, 2 × USB 3.0"],
      ["Network", "RJ45 Gigabit Ethernet"],
      ["Audio", "3-in-1 (Mic / Out / In)"]
    ]
  },
  usb_port: {
    title: "USB 2.0/3.0 Port",
    desc: "Universal Serial Bus ports for connecting peripherals. USB 2.0 (black) and USB 3.0 (blue) with different data transfer speeds.",
    specs: [
      ["USB 2.0", "480 Mbps (Black ports)"],
      ["USB 3.0", "5 Gbps (Blue ports)"],
      ["Connector", "Type-A"],
      ["Power", "5V DC"]
    ]
  },
  hdmi_port: {
    title: "HDMI Video Output",
    desc: "High-Definition Multimedia Interface for digital video and audio output to monitors and TVs.",
    specs: [
      ["Version", "HDMI 1.4"],
      ["Resolution", "Up to 4K @ 30Hz"],
      ["Audio", "8-channel digital"],
      ["Connector", "Type-A"]
    ]
  },
  vga_port: {
    title: "VGA (D-Sub) Port",
    desc: "Video Graphics Array analog video output for legacy monitors and projectors with 15-pin D-sub connector.",
    specs: [
      ["Standard", "VGA / D-Sub 15"],
      ["Connector", "DE-15 (HD-15)"],
      ["Max Resolution", "2048×1536"],
      ["Color", "Blue shell"]
    ]
  },
  rj45_port: {
    title: "RJ45 Ethernet Port",
    desc: "Gigabit Ethernet network interface for wired internet and network connections with activity LEDs.",
    specs: [
      ["Standard", "IEEE 802.3ab"],
      ["Speed", "1000 Mbps (1 Gbps)"],
      ["LEDs", "Link (Green), Activity (Orange)"],
      ["Connector", "RJ45"]
    ]
  },
  audio_jack: {
    title: "3.5mm Audio Jacks",
    desc: "Standard 3.5mm audio connectors for microphone input, line output, and line input.",
    specs: [
      ["Pink", "Microphone Input"],
      ["Green", "Line Out (Speakers)"],
      ["Blue", "Line In"],
      ["Connector", "3.5mm TRS"]
    ]
  },
  power_24: {
    title: "24-Pin ATX Power Connector",
    desc: "Main 24-pin ATX power connector for motherboard power supply, providing 3.3V, 5V, and 12V rails.",
    specs: [
      ["Connector", "24-Pin ATX"],
      ["Voltage Rails", "3.3V, 5V, 12V"],
      ["Location", "Right Edge"],
      ["Color", "Black"]
    ]
  },
  sata_ports: {
    title: "SATA Data Ports",
    desc: "SATA 3.0 data connectors for storage devices (HDD, SSD, optical drives).",
    specs: [
      ["Standard", "SATA 3.0 (6 Gbps)"],
      ["Ports", "2 × SATA"],
      ["Connector", "7-pin data"],
      ["Color", "Black"]
    ]
  },
  cmos: {
    title: "CR2032 CMOS Battery",
    desc: "Circular coin-cell lithium battery inside a black retention holder near the rear USB stack, maintaining BIOS settings and system clock.",
    specs: [
      ["Type", "CR2032 3V Lithium"],
      ["Holder", "Vertical/Horizontal Black"],
      ["Placement", "Lower-Left of CPU Socket"],
      ["Purpose", "BIOS & RTC Memory"]
    ]
  },
  vrm_heatsink: {
    title: "VRM Heatsink Array",
    desc: "Aluminum heatsinks covering the CPU power delivery MOSFETs and chokes for thermal management.",
    specs: [
      ["Material", "Anodized Aluminum"],
      ["Fins", "Radiator Style"],
      ["Coverage", "4-Phase VRM"],
      ["Mounting", "Push-Pin Clips"]
    ]
  },
  fan_header: {
    title: "CPU_FAN Header",
    desc: "4-pin PWM fan header for CPU cooler connection, located near the CPU socket area.",
    specs: [
      ["Pins", "4-Pin PWM"],
      ["Location", "Top-Left of CPU"],
      ["Voltage", "12V"],
      ["Control", "PWM Speed"]
    ]
  },
  front_panel: {
    title: "F_PANEL Header",
    desc: "Front panel header for power switch, reset switch, power LED, and HDD LED connections.",
    specs: [
      ["Pins", "9-Pin Block"],
      ["Functions", "PWR, RESET, LEDs"],
      ["Location", "Bottom-Right"],
      ["Label", "F_PANEL"]
    ]
  },
  usb_header: {
    title: "USB 3.0 Internal Header",
    desc: "19-pin USB 3.0 internal header for front panel USB 3.0 ports.",
    specs: [
      ["Standard", "USB 3.0 (19-pin)"],
      ["Ports", "2 × USB 3.0"],
      ["Location", "Bottom-Center"],
      ["Label", "F_USB3.0"]
    ]
  },
  bios_chip: {
    title: "BIOS/UEFI Chip",
    desc: "SPI flash memory chip containing the motherboard firmware/BIOS.",
    specs: [
      ["Type", "SPI Flash"],
      ["Capacity", "8-32 MB"],
      ["Package", "SOIC-8"],
      ["Location", "Near Chipset"]
    ]
  },
  super_io: {
    title: "Super I/O Controller",
    desc: "Integrated circuit controlling fan headers, temperature monitoring, and legacy I/O functions.",
    specs: [
      ["Function", "Fan / Temp / Legacy I/O"],
      ["Package", "QFP-128"],
      ["Location", "Bottom-Right"]
    ]
  }
};

function createTopPCBTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  // Base dark brown-black PCB with slight gradient
  const gradient = ctx.createLinearGradient(0, 0, 1024, 1024);
  gradient.addColorStop(0, "#251c18");
  gradient.addColorStop(0.5, "#1f1814");
  gradient.addColorStop(1, "#1a1410");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 1024);

  // More realistic copper trace network - thicker traces with 45-degree angles
  ctx.strokeStyle = "rgba(180, 140, 100, 0.25)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 200; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 1024;
    const len = 30 + Math.random() * 150;
    ctx.beginPath();
    ctx.moveTo(x, y);
    if (Math.random() > 0.5) {
      ctx.lineTo(x + len, y);
      ctx.lineTo(x + len + 15, y + (Math.random() > 0.5 ? 15 : -15));
    } else {
      ctx.lineTo(x, y + len);
      ctx.lineTo(x + (Math.random() > 0.5 ? 15 : -15), y + len + 15);
    }
    ctx.stroke();
  }

  // Thin signal traces
  ctx.strokeStyle = "rgba(140, 110, 80, 0.2)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 300; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 1024;
    const len = 20 + Math.random() * 80;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y);
    ctx.stroke();
  }

  // Vias (circular solder pads)
  ctx.fillStyle = "rgba(190, 160, 120, 0.4)";
  for (let i = 0; i < 150; i++) {
    const vx = 50 + Math.random() * 924;
    const vy = 50 + Math.random() * 924;
    ctx.beginPath();
    ctx.arc(vx, vy, 2 + Math.random() * 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Diagonal white/silver striped keep-out zone around CPU socket (iconic from Reference View 1)
  ctx.save();
  ctx.translate(495, 310);
  ctx.beginPath();
  ctx.moveTo(-190, -190);
  ctx.lineTo(190, -190);
  ctx.lineTo(190, 190);
  ctx.lineTo(-190, 190);
  ctx.closePath();
  ctx.clip();

  ctx.strokeStyle = "rgba(220, 226, 232, 0.5)";
  ctx.lineWidth = 5;
  for (let s = -400; s < 400; s += 14) {
    ctx.beginPath();
    ctx.moveTo(s, -220);
    ctx.lineTo(s + 220, 220);
    ctx.stroke();
  }
  ctx.restore();

  // Clear center dark square inside CPU zone
  ctx.fillStyle = "#1f1814";
  ctx.fillRect(365, 180, 260, 260);

  // CPU socket outline
  ctx.strokeStyle = "rgba(180, 140, 100, 0.4)";
  ctx.lineWidth = 2;
  ctx.strokeRect(375, 190, 240, 240);

  // White silkscreen branding: POWERX™
  ctx.save();
  ctx.translate(765, 290);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "#e6edf3";
  ctx.font = "bold 36px Arial";
  ctx.fillText("POWERX™", -90, 0);
  ctx.restore();

  // Model silkscreen: ZS H81 V3.1
  ctx.fillStyle = "#d0d7de";
  ctx.font = "bold 18px monospace";
  ctx.fillText("ZS H81 V3.1", 405, 695);

  // "Made in China" or similar text
  ctx.fillStyle = "#8b949e";
  ctx.font = "11px monospace";
  ctx.fillText("REV: 1.0", 405, 715);

  // Header labels
  ctx.font = "bold 13px monospace";
  ctx.fillStyle = "#c9d1d9";
  ctx.fillText("ATX12V", 215, 125);
  ctx.fillText("CPU_FAN", 280, 125);
  ctx.fillText("SYS_FAN", 345, 125);
  ctx.fillText("USB3", 85, 68);
  ctx.fillText("RJ45", 85, 650);
  ctx.fillText("AUDIO", 85, 765);
  ctx.fillText("PCIEX16", 390, 915);
  ctx.fillText("PCIEX1", 250, 820);
  ctx.fillText("F_PANEL", 645, 920);
  ctx.fillText("F_USB3.0", 520, 920);
  ctx.fillText("SATA", 790, 580);
  ctx.fillText("M2_1", 250, 350);
  ctx.fillText("DDR3", 820, 520);

  // SMD component pads (rectangular)
  ctx.fillStyle = "rgba(198, 204, 210, 0.5)";
  for (let i = 0; i < 300; i++) {
    const px = 40 + Math.random() * 944;
    const py = 40 + Math.random() * 944;
    const w = 4 + Math.random() * 8;
    const h = 3 + Math.random() * 6;
    ctx.fillRect(px, py, w, h);
  }

  // Small resistor/capacitor silkscreen outlines
  ctx.strokeStyle = "rgba(200, 210, 220, 0.3)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 80; i++) {
    const rx = 50 + Math.random() * 924;
    const ry = 50 + Math.random() * 924;
    ctx.strokeRect(rx, ry, 12, 6);
  }

  // Mounting hole silkscreen circles
  ctx.strokeStyle = "rgba(200, 210, 220, 0.4)";
  ctx.lineWidth = 2;
  const holeTexCoords = [
    [140, 180], [880, 180],
    [140, 500], [880, 500],
    [140, 820], [880, 820]
  ];
  holeTexCoords.forEach(([hx, hy]) => {
    ctx.beginPath();
    ctx.arc(hx, hy, 25, 0, Math.PI * 2);
    ctx.stroke();
  });

  return new THREE.CanvasTexture(canvas);
}

function createBottomPCBTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  // Base color with gradient
  const gradient = ctx.createLinearGradient(0, 0, 1024, 1024);
  gradient.addColorStop(0, "#1c1512");
  gradient.addColorStop(0.5, "#181011");
  gradient.addColorStop(1, "#140d0e");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 1024);

  // Dense parallel underside trace lines (more realistic)
  ctx.strokeStyle = "rgba(140, 110, 80, 0.35)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 250; i++) {
    const y = 60 + i * 3.8;
    ctx.beginPath();
    ctx.moveTo(80, y);
    ctx.lineTo(400 + (i % 6) * 45, y);
    ctx.stroke();
  }

  // Additional horizontal traces
  ctx.strokeStyle = "rgba(120, 95, 65, 0.3)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 180; i++) {
    const x = 60 + i * 5;
    ctx.beginPath();
    ctx.moveTo(x, 100);
    ctx.lineTo(x, 300 + (i % 4) * 40);
    ctx.stroke();
  }

  // White outline box around backplate
  ctx.strokeStyle = "rgba(210, 215, 220, 0.35)";
  ctx.lineWidth = 3;
  ctx.strokeRect(270, 180, 440, 390);
  ctx.beginPath();
  ctx.moveTo(270, 180); ctx.lineTo(710, 570);
  ctx.moveTo(710, 180); ctx.lineTo(270, 570);
  ctx.stroke();

  // Silver through-hole solder joint arrays (DIMM & PCIe pins on underside)
  ctx.fillStyle = "#cfd6dc";
  // Vertical DIMM solder rows
  for (let r = 0; r < 68; r++) {
    ctx.beginPath();
    ctx.arc(825, 190 + r * 8, 2.6, 0, Math.PI * 2);
    ctx.arc(845, 190 + r * 8, 2.6, 0, Math.PI * 2);
    ctx.arc(890, 190 + r * 8, 2.6, 0, Math.PI * 2);
    ctx.arc(910, 190 + r * 8, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  // Horizontal PCIe x16 solder rows
  for (let c = 0; c < 72; c++) {
    ctx.beginPath();
    ctx.arc(240 + c * 8, 920, 2.8, 0, Math.PI * 2);
    ctx.arc(240 + c * 8, 938, 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // PCIe x1 solder rows
  for (let c = 0; c < 18; c++) {
    ctx.beginPath();
    ctx.arc(180 + c * 8, 720, 2.5, 0, Math.PI * 2);
    ctx.arc(180 + c * 8, 735, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Scattered rear I/O solder blobs
  for (let s = 0; s < 180; s++) {
    const sx = 45 + Math.random() * 140;
    const sy = 100 + Math.random() * 760;
    ctx.beginPath();
    ctx.arc(sx, sy, 2.5 + Math.random() * 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Additional solder pads for chip area
  for (let s = 0; s < 100; s++) {
    const sx = 400 + Math.random() * 250;
    const sy = 350 + Math.random() * 150;
    ctx.beginPath();
    ctx.arc(sx, sy, 2 + Math.random() * 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Ground plane areas (darker patches)
  ctx.fillStyle = "rgba(20, 15, 12, 0.5)";
  ctx.fillRect(500, 350, 200, 150);
  ctx.fillRect(300, 600, 400, 100);

  return new THREE.CanvasTexture(canvas);
}

function buildMotherboard() {
  const root = new THREE.Group();
  const interactiveMeshes = [];

  const registerPart = (mesh, key) => {
    mesh.userData.partKey = key;
    interactiveMeshes.push(mesh);
    return mesh;
  };

  // Shared Materials
  const matBlackPlastic = new THREE.MeshStandardMaterial({ color: 0x16181c, roughness: 0.55, metalness: 0.1 });
  const matCreamPlastic = new THREE.MeshStandardMaterial({ color: 0xe6dcc8, roughness: 0.5, metalness: 0.05 });
  const matBrushedSteel = new THREE.MeshStandardMaterial({ color: 0xc2c8ce, roughness: 0.28, metalness: 0.88 });
  const matDarkHeatsink = new THREE.MeshStandardMaterial({ color: 0x191b1e, roughness: 0.38, metalness: 0.72 });
  const matGold = new THREE.MeshStandardMaterial({ color: 0xd4a942, roughness: 0.3, metalness: 0.9 });
  const matBluePort = new THREE.MeshStandardMaterial({ color: 0x1b6ec2, roughness: 0.35, metalness: 0.15 });
  const matChoke = new THREE.MeshStandardMaterial({ color: 0x3b3e42, roughness: 0.75, metalness: 0.2 });
  const matCapSilver = new THREE.MeshStandardMaterial({ color: 0xb8bec6, roughness: 0.22, metalness: 0.85 });

  // 1. PCB Board (17 x 0.22 x 19 units, representing ~170x190mm Micro-ATX)
  const pcbW = 17.0, pcbH = 0.22, pcbD = 19.0;
  const topTex = createTopPCBTexture();
  const botTex = createBottomPCBTexture();
  const matSidePCB = new THREE.MeshStandardMaterial({ color: 0x2a211b, roughness: 0.6 });
  const matTopPCB = new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.42, metalness: 0.12 });
  const matBotPCB = new THREE.MeshStandardMaterial({ map: botTex, roughness: 0.45, metalness: 0.12 });

  const pcbGeo = new THREE.BoxGeometry(pcbW, pcbH, pcbD);
  const pcb = new THREE.Mesh(pcbGeo, [matSidePCB, matSidePCB, matTopPCB, matBotPCB, matSidePCB, matSidePCB]);
  pcb.castShadow = true;
  pcb.receiveShadow = true;
  registerPart(pcb, "pcb");
  root.add(pcb);

  // 6 Mounting Holes (Gold rings on top & bottom)
  const holeCoords = [
    [-7.8, -8.8], [7.8, -8.8],
    [-7.8, 0.2], [7.8, 0.2],
    [-7.8, 8.8], [7.8, 8.8]
  ];
  const ringGeo = new THREE.RingGeometry(0.22, 0.42, 20);
  holeCoords.forEach(([hx, hz]) => {
    const topRing = new THREE.Mesh(ringGeo, matGold);
    topRing.rotation.x = -Math.PI / 2;
    topRing.position.set(hx, pcbH / 2 + 0.006, hz);
    root.add(topRing);

    const botRing = new THREE.Mesh(ringGeo, matGold);
    botRing.rotation.x = Math.PI / 2;
    botRing.position.set(hx, -pcbH / 2 - 0.006, hz);
    root.add(botRing);
  });

  // 2. CPU Socket (LGA 1150) & PnP Cover - More accurate
  const cpuGroup = new THREE.Group();
  cpuGroup.position.set(-0.2, pcbH / 2, -3.5);

  const socketBase = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.3, 4.2), matBlackPlastic);
  socketBase.position.y = 0.15;
  cpuGroup.add(socketBase);

  const ilmFrame = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.2, 4.6), matBrushedSteel);
  ilmFrame.position.y = 0.4;
  registerPart(ilmFrame, "cpu_socket");
  cpuGroup.add(ilmFrame);

  // LGA 1150 pin grid (1150 pins - simplified representation)
  for (let row = 0; row < 34; row++) {
    for (let col = 0; col < 34; col++) {
      if ((row + col) % 2 === 0) { // Staggered pattern
        const pin = new THREE.Mesh(
          new THREE.CylinderGeometry(0.02, 0.02, 0.15, 6),
          matGold
        );
        pin.position.set(-2.0 + col * 0.12, 0.25, -2.2 + row * 0.12);
        cpuGroup.add(pin);
      }
    }
  }

  const pnpCap = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.25, 3.2), matBlackPlastic);
  pnpCap.position.y = 0.52;
  registerPart(pnpCap, "cpu_socket");
  cpuGroup.add(pnpCap);

  // Retention Lever Arm
  const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 4.6, 12), matBrushedSteel);
  lever.rotation.x = Math.PI / 2;
  lever.position.set(2.4, 0.35, 0.3);
  cpuGroup.add(lever);

  // Lever handle
  const leverHandle = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 0.35, 0.8),
    matBrushedSteel
  );
  leverHandle.position.set(2.4, 0.5, 2.7);
  cpuGroup.add(leverHandle);

  root.add(cpuGroup);

  // Underside Metal CPU Backplate (Matches Reference Views 2 & 5)
  const backplateGroup = new THREE.Group();
  backplateGroup.position.set(-0.2, -pcbH / 2 - 0.14, -3.5);
  const bpCenter = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.26, 4.6), matBrushedSteel);
  registerPart(bpCenter, "cpu_socket");
  backplateGroup.add(bpCenter);

  const armOffsets = [[-2.1, -2.1], [2.1, -2.1], [-2.1, 2.1], [2.1, 2.1]];
  armOffsets.forEach(([ax, az]) => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.28, 16), matBrushedSteel);
    arm.position.set(ax, 0, az);
    backplateGroup.add(arm);
  });
  root.add(backplateGroup);

  // 3. Dual DDR3 Memory Slots (Right edge) - More accurate
  const ramGroup = new THREE.Group();
  [4.8, 5.75].forEach((rx) => {
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.65, 12.0), matBlackPlastic);
    slot.position.set(rx, pcbH / 2 + 0.325, -1.6);
    registerPart(slot, "ram_slots");
    ramGroup.add(slot);

    // Gold contacts for DIMM (240 pins = 120 per side)
    for (let col = 0; col < 60; col++) {
      for (let row = 0; row < 2; row++) {
        const contact = new THREE.Mesh(
          new THREE.BoxGeometry(0.012, 0.04, 0.008),
          matGold
        );
        contact.position.set(rx, pcbH / 2 + 0.4, -7.2 + col * 0.19 + row * 0.08);
        ramGroup.add(contact);
      }
    }

    // Cream-white locking latches at both ends
    [-6.1, 6.1].forEach((lz) => {
      const latch = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.85, 0.45), matCreamPlastic);
      latch.position.set(rx, pcbH / 2 + 0.42, -1.6 + lz);
      registerPart(latch, "ram_slots");
      ramGroup.add(latch);
    });
  });
  root.add(ramGroup);

  // 4. H81 Chipset Heatsink (Black Finned Aluminum)
  const hsGroup = new THREE.Group();
  hsGroup.position.set(0.4, pcbH / 2, 4.3);
  const hsBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.25, 3.8), matDarkHeatsink);
  hsBase.position.y = 0.125;
  registerPart(hsBase, "chipset");
  hsGroup.add(hsBase);

  for (let i = -1.65; i <= 1.65; i += 0.33) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.95, 3.7), matDarkHeatsink);
    fin.position.set(i, 0.62, 0);
    registerPart(fin, "chipset");
    hsGroup.add(fin);
  }
  root.add(hsGroup);

  // 5. M.2 NVMe Slot & Standoffs
  const m2Slot = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.36, 1.9), matBlackPlastic);
  m2Slot.position.set(-3.1, pcbH / 2 + 0.18, 1.2);
  registerPart(m2Slot, "m2_slot");
  root.add(m2Slot);

  [0.2, 2.2].forEach((sx) => {
    const standoff = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.26, 14), matBrushedSteel);
    standoff.position.set(sx, pcbH / 2 + 0.13, 1.2);
    root.add(standoff);
  });

  // 6. PCIe x16 Slot & PCIe x1 Slot (Bottom edge) - More accurate
  const pcie16Group = new THREE.Group();
  const pcie16Base = new THREE.Mesh(
    new THREE.BoxGeometry(9.4, 0.65, 0.55),
    matBlackPlastic
  );
  pcie16Base.position.set(0.3, pcbH / 2 + 0.325, 8.1);
  pcie16Base.userData.partKey = "pcie_x16";
  interactiveMeshes.push(pcie16Base);
  pcie16Group.add(pcie16Base);

  // PCIe x16 gold contacts (many pins)
  for (let col = 0; col < 32; col++) {
    for (let row = 0; row < 2; row++) {
      const contact = new THREE.Mesh(
        new THREE.BoxGeometry(0.015, 0.05, 0.01),
        matGold
      );
      contact.position.set(-4.2 + col * 0.28, pcbH / 2 + 0.4, 8.1 + row * 0.15);
      pcie16Group.add(contact);
    }
  }

  // PCIe x16 retention latch (cream)
  const pcieLatch = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.7, 0.55),
    matCreamPlastic
  );
  pcieLatch.position.set(5.2, pcbH / 2 + 0.35, 8.1);
  pcie16Group.add(pcieLatch);
  root.add(pcie16Group);

  // PCIe x1 Slot
  const pcie1Group = new THREE.Group();
  const pcie1Base = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.6, 0.5),
    matBlackPlastic
  );
  pcie1Base.position.set(-2.5, pcbH / 2 + 0.3, 6.1);
  pcie1Base.userData.partKey = "pcie_x16";
  interactiveMeshes.push(pcie1Base);
  pcie1Group.add(pcie1Base);

  // PCIe x1 contacts
  for (let col = 0; col < 8; col++) {
    for (let row = 0; row < 2; row++) {
      const contact = new THREE.Mesh(
        new THREE.BoxGeometry(0.015, 0.05, 0.01),
        matGold
      );
      contact.position.set(-3.4 + col * 0.28, pcbH / 2 + 0.38, 6.1 + row * 0.15);
      pcie1Group.add(contact);
    }
  }
  root.add(pcie1Group);

  // 7. VRM Power Chokes & Solid Capacitors
  const vrmGroup = new THREE.Group();
  [-4.6, -3.3, -2.0, -0.7].forEach((vz) => {
    const choke = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.62, 1.05), matChoke);
    choke.position.set(-4.1, pcbH / 2 + 0.31, vz);
    registerPart(choke, "vrm");
    vrmGroup.add(choke);
  });

  const capPositions = [
    [-2.8, -4.8], [-2.8, -3.9], [-2.8, -3.0], [-2.8, -2.1], [-2.8, -1.2],
    [-5.5, -4.5], [-5.5, -3.3], [-5.5, -2.1],
    [3.8, -5.8], [3.8, -4.6], [3.8, 1.8], [3.8, 3.0],
    [6.6, -6.2], [6.6, -5.0], [6.6, 5.2], [6.6, 6.2]
  ];
  capPositions.forEach(([cx, cz]) => {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.68, 16), matCapSilver);
    cap.position.set(cx, pcbH / 2 + 0.34, cz);
    registerPart(cap, "vrm");
    vrmGroup.add(cap);
  });
  root.add(vrmGroup);

  // VRM Heatsinks (added above the VRM area)
  const vrmHsGroup = new THREE.Group();
  // Main VRM heatsink block
  const vrmHsBase = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.45, 4.2), matDarkHeatsink);
  vrmHsBase.position.set(-4.1, pcbH / 2 + 0.65, -2.65);
  registerPart(vrmHsBase, "vrm_heatsink");
  vrmHsGroup.add(vrmHsBase);

  // Heatsink fins
  for (let i = -1.9; i <= 1.9; i += 0.38) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.85, 4.0), matDarkHeatsink);
    fin.position.set(-4.1 + i, pcbH / 2 + 0.95, -2.65);
    registerPart(fin, "vrm_heatsink");
    vrmHsGroup.add(fin);
  }
  root.add(vrmHsGroup);

  // 8. 4-Pin ATX 12V CPU Power Header - More accurate
  const atx4Group = new THREE.Group();
  const atx4Base = new THREE.Mesh(
    new THREE.BoxGeometry(1.0, 0.85, 1.0),
    matBlackPlastic
  );
  atx4Base.position.set(-4.1, pcbH / 2 + 0.425, -7.1);
  atx4Base.userData.partKey = "cpu_power";
  interactiveMeshes.push(atx4Base);
  atx4Group.add(atx4Base);

  // 4-pin arrangement (2 rows of 2)
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      const pin = new THREE.Mesh(
        new THREE.BoxGeometry(0.02, 0.08, 0.02),
        matGold
      );
      pin.position.set(-4.1, pcbH / 2 + 0.52, -7.5 + col * 0.4 + row * 0.08);
      atx4Group.add(pin);
    }
  }
  root.add(atx4Group);

  // CPU_FAN Header (4-pin PWM)
  const cpuFan = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.65, 0.8), matBlackPlastic);
  cpuFan.position.set(-2.7, pcbH / 2 + 0.325, -7.1);
  registerPart(cpuFan, "fan_header");
  root.add(cpuFan);

  // Fan header pins (4 gold pins)
  for (let i = 0; i < 4; i++) {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.32, 8), matGold);
    pin.position.set(-2.9 + i * 0.17, pcbH / 2 + 0.46, -7.1);
    root.add(pin);
  }

  // SYS_FAN Header (4-pin PWM) - Additional fan header
  const sysFan = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.65, 0.8), matBlackPlastic);
  sysFan.position.set(-1.5, pcbH / 2 + 0.325, -7.1);
  registerPart(sysFan, "fan_header");
  root.add(sysFan);

  // SYS_FAN pins
  for (let i = 0; i < 4; i++) {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.32, 8), matGold);
    pin.position.set(-1.7 + i * 0.17, pcbH / 2 + 0.46, -7.1);
    root.add(pin);
  }

  // 9. 24-Pin ATX Power Connector - More accurate
  const atx24Group = new THREE.Group();
  const atx24Base = new THREE.Mesh(
    new THREE.BoxGeometry(1.0, 0.9, 5.0),
    matBlackPlastic
  );
  atx24Base.position.set(7.4, pcbH / 2 + 0.45, 2.1);
  atx24Base.userData.partKey = "power_24";
  interactiveMeshes.push(atx24Base);
  atx24Group.add(atx24Base);

  // 24-pin arrangement (2 rows of 12)
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 12; col++) {
      const pin = new THREE.Mesh(
        new THREE.BoxGeometry(0.02, 0.08, 0.02),
        matGold
      );
      pin.position.set(7.4, pcbH / 2 + 0.55, -0.3 + col * 0.4 + row * 0.08);
      atx24Group.add(pin);
    }
  }
  root.add(atx24Group);

  // SATA Ports - More accurate (7-pin L-shaped)
  const sataGroup = new THREE.Group();
  [5.3, 6.5].forEach((sz, idx) => {
    const sataBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.65, 1.25),
      matBlackPlastic
    );
    sataBase.position.set(7.05, pcbH / 2 + 0.325, sz);
    sataBase.userData.partKey = "sata_ports";
    interactiveMeshes.push(sataBase);
    sataGroup.add(sataBase);

    // SATA 7-pin connector
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 4; col++) {
        const pin = new THREE.Mesh(
          new THREE.BoxGeometry(0.015, 0.06, 0.015),
          matGold
        );
        pin.position.set(7.0, pcbH / 2 + 0.4, sz - 0.4 + col * 0.25 + row * 0.06);
        sataGroup.add(pin);
      }
    }
  });
  root.add(sataGroup);

  // F_PANEL Header (9-pin front panel header)
  const fPanel = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.6, 1.0), matBlackPlastic);
  fPanel.position.set(6.1, pcbH / 2 + 0.3, 8.1);
  registerPart(fPanel, "front_panel");
  root.add(fPanel);

  // F_PANEL pins (9 pins in 2x5 arrangement)
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 5; col++) {
      if (row === 1 && col === 4) continue;
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.28, 8), matGold);
      pin.position.set(5.7 + col * 0.14, pcbH / 2 + 0.42, 7.8 + row * 0.14);
      root.add(pin);
    }
  }

  // USB 3.0 Internal Header (19-pin)
  const usb3Header = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.8, 1.7), matBlackPlastic);
  usb3Header.position.set(4.9, pcbH / 2 + 0.4, 8.1);
  registerPart(usb3Header, "usb_header");
  root.add(usb3Header);

  // USB header pins (19 pins)
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 10; col++) {
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.28, 8), matGold);
      pin.position.set(4.3 + col * 0.11, pcbH / 2 + 0.48, 7.4 + row * 0.14);
      root.add(pin);
    }
  }

  // 10. CR2032 CMOS Battery
  const cmosHolder = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.36, 24), matBlackPlastic);
  cmosHolder.position.set(-5.3, pcbH / 2 + 0.18, 0.5);
  registerPart(cmosHolder, "cmos");
  root.add(cmosHolder);

  const cmosCell = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.42, 24), matBrushedSteel);
  cmosCell.position.set(-5.3, pcbH / 2 + 0.21, 0.5);
  registerPart(cmosCell, "cmos");
  root.add(cmosCell);

  // 11. Rear I/O Connectivity Stack (Left Edge - Based on Reference Images)
  const ioGroup = new THREE.Group();
  const ioX = -pcbW / 2 + 0.55;

  // USB 2.0 Port (Type-A) - Accurate to reference
  const createUSBPort = (z, isUSB3 = false) => {
    const usbGroup = new THREE.Group();
    const portKey = isUSB3 ? "usb_port" : "usb_port";

    // Outer metal shell (brushed steel)
    const usbShell = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 0.9, 1.4),
      matBrushedSteel
    );
    usbShell.position.set(ioX - 0.3, pcbH / 2 + 0.45, z);
    usbShell.userData.partKey = portKey;
    interactiveMeshes.push(usbShell);
    usbGroup.add(usbShell);

    // Inner plastic recess
    const innerColor = isUSB3 ? matBluePort : matBlackPlastic;
    const usbInner = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.7, 1.15),
      innerColor
    );
    usbInner.position.set(ioX - 0.4, pcbH / 2 + 0.35, z);
    usbInner.userData.partKey = portKey;
    interactiveMeshes.push(usbInner);
    usbGroup.add(usbInner);

    // Divider in the middle
    const divider = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.6, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.5 })
    );
    divider.position.set(ioX - 0.4, pcbH / 2 + 0.35, z);
    usbGroup.add(divider);

    // USB connector pins (4 pins)
    for (let i = 0; i < 4; i++) {
      const pin = new THREE.Mesh(
        new THREE.BoxGeometry(0.025, 0.1, 0.035),
        matGold
      );
      pin.position.set(ioX - 0.6, pcbH / 2 + 0.35, z - 0.32 + i * 0.2);
      usbGroup.add(pin);
    }

    return usbGroup;
  };

  // USB 2.0 ports (2 stacked on top)
  root.add(createUSBPort(-7.3, false));
  root.add(createUSBPort(-6.1, false));

  // HDMI Port - Accurate to reference
  const hdmiGroup = new THREE.Group();
  const hdmiShell = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.5, 1.5),
    matBrushedSteel
  );
  hdmiShell.position.set(ioX - 0.25, pcbH / 2 + 0.25, -4.8);
  hdmiShell.userData.partKey = "hdmi_port";
  interactiveMeshes.push(hdmiShell);
  hdmiGroup.add(hdmiShell);

  // HDMI inner plastic
  const hdmiInner = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.3, 1.2),
    matBlackPlastic
  );
  hdmiInner.position.set(ioX - 0.35, pcbH / 2 + 0.15, -4.8);
  hdmiGroup.add(hdmiInner);

  // HDMI pins (simplified representation)
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 10; col++) {
      if (row === 1 && col === 4) continue;
      const pin = new THREE.Mesh(
        new THREE.BoxGeometry(0.015, 0.06, 0.015),
        matGold
      );
      pin.position.set(ioX - 0.4, pcbH / 2 + 0.18, -5.2 + col * 0.11 + row * 0.04);
      hdmiGroup.add(pin);
    }
  }
  root.add(hdmiGroup);

  // VGA (D-Sub 15) - Accurate to reference
  const vgaGroup = new THREE.Group();
  const vgaShell = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 1.1, 2.5),
    matBrushedSteel
  );
  vgaShell.position.set(ioX - 0.45, pcbH / 2 + 0.55, -2.4);
  vgaShell.userData.partKey = "vga_port";
  interactiveMeshes.push(vgaShell);
  vgaGroup.add(vgaShell);

  // Blue plastic face
  const vgaFace = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.7, 1.7),
    matBluePort
  );
  vgaFace.position.set(ioX - 0.95, pcbH / 2 + 0.55, -2.4);
  vgaGroup.add(vgaFace);

  // VGA 15-pin arrangement
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 5; col++) {
      const pin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 0.1, 8),
        matBrushedSteel
      );
      pin.rotation.x = Math.PI / 2;
      pin.position.set(ioX - 1.0, pcbH / 2 + 0.38 + row * 0.15, -3.0 + col * 0.35);
      vgaGroup.add(pin);
    }
  }

  // VGA mounting screws
  [-0.7, 0.7].forEach((offset) => {
    const screw = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.1, 0.2, 8),
      matBrushedSteel
    );
    screw.rotation.x = Math.PI / 2;
    screw.position.set(ioX - 1.0, pcbH / 2 + 0.55, -2.4 + offset);
    vgaGroup.add(screw);
  });
  root.add(vgaGroup);

  // USB 2.0 ports (2 stacked in middle)
  root.add(createUSBPort(0.0, false));
  root.add(createUSBPort(1.2, false));

  // USB 3.0 ports (2 stacked, blue)
  root.add(createUSBPort(2.0, true));
  root.add(createUSBPort(3.2, true));

  // RJ45 Ethernet Port - Accurate to reference
  const rj45Group = new THREE.Group();
  const rj45Shell = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 1.25, 1.6),
    matBrushedSteel
  );
  rj45Shell.position.set(ioX - 0.55, pcbH / 2 + 0.625, 4.2);
  rj45Shell.userData.partKey = "rj45_port";
  interactiveMeshes.push(rj45Shell);
  rj45Group.add(rj45Shell);

  // RJ45 opening
  const rj45Opening = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.45, 1.0),
    matBlackPlastic
  );
  rj45Opening.position.set(ioX - 0.85, pcbH / 2 + 0.625, 4.2);
  rj45Group.add(rj45Opening);

  // RJ45 8-pin connector
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 4; col++) {
      const pin = new THREE.Mesh(
        new THREE.BoxGeometry(0.015, 0.08, 0.015),
        matGold
      );
      pin.position.set(ioX - 1.0, pcbH / 2 + 0.65, 3.8 + col * 0.18 + row * 0.04);
      rj45Group.add(pin);
    }
  }

  // LED indicators
  const ledGreen = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.05, 8),
    new THREE.MeshStandardMaterial({ color: 0x00ff00, emissive: 0x00ff00, emissiveIntensity: 0.5 })
  );
  ledGreen.position.set(ioX + 0.05, pcbH / 2 + 1.1, 4.4);
  rj45Group.add(ledGreen);

  const ledOrange = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.05, 8),
    new THREE.MeshStandardMaterial({ color: 0xff6600, emissive: 0xff6600, emissiveIntensity: 0.5 })
  );
  ledOrange.position.set(ioX + 0.05, pcbH / 2 + 1.1, 4.0);
  rj45Group.add(ledOrange);
  root.add(rj45Group);

  // Audio Jacks (3.5mm) - Accurate to reference
  const audioGroup = new THREE.Group();
  const audioShell = new THREE.Mesh(
    new THREE.BoxGeometry(0.85, 2.5, 1.1),
    matBrushedSteel
  );
  audioShell.position.set(ioX - 0.35, pcbH / 2 + 1.25, 6.5);
  audioShell.userData.partKey = "audio_jack";
  interactiveMeshes.push(audioShell);
  audioGroup.add(audioShell);

  const audioColors = [0xff77a9, 0x62d96b, 0x5ca4ff];
  audioColors.forEach((col, idx) => {
    const jack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.2, 0.3, 16),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.35, metalness: 0.2 })
    );
    jack.rotation.z = Math.PI / 2;
    jack.position.set(ioX - 0.7, pcbH / 2 + 2.05 - idx * 0.65, 6.5);
    audioGroup.add(jack);

    const ring = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.13, 0.33, 16),
      matBlackPlastic
    );
    ring.rotation.z = Math.PI / 2;
    ring.position.set(ioX - 0.75, pcbH / 2 + 2.05 - idx * 0.65, 6.5);
    audioGroup.add(ring);
  });
  root.add(audioGroup);

  // Add silkscreen labels on PCB near I/O ports
  const addLabel = (text, x, z) => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "rgba(0, 0, 0, 0)";
    ctx.fillRect(0, 0, 128, 32);

    ctx.fillStyle = "#c9d1d9";
    ctx.font = "bold 16px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 64, 16);

    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 0.9
    });

    const label = new THREE.Mesh(
      new THREE.PlaneGeometry(1.0, 0.25),
      material
    );
    label.position.set(x, pcbH / 2 + 0.02, z);
    label.rotation.x = -Math.PI / 2;
    root.add(label);
  };

  addLabel("USB", -6.7, -7.3);
  addLabel("HDMI", -3.3, -4.8);
  addLabel("VGA", -1.3, -2.4);
  addLabel("USB", 0.6, 0.0);
  addLabel("USB3", 2.6, 2.6);
  addLabel("LAN", 0.4, 4.2);
  addLabel("AUDIO", 1.4, 6.5);
  addLabel("PCIEX16", 0.5, 8.1);
  addLabel("PCIEX1", -2.5, 6.1);
  addLabel("DDR3", 5.3, -1.6);
  addLabel("ATX24", 7.4, 2.1);
  addLabel("SATA", 7.05, 5.9);
  addLabel("CPU_FAN", -2.7, -7.1);
  addLabel("ATX12V", -4.1, -7.1);

  // 12. BIOS Chip (SPI Flash - SOIC-8 package)
  const biosChip = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.15, 0.5), matBlackPlastic);
  biosChip.position.set(2.2, pcbH / 2 + 0.075, 4.8);
  registerPart(biosChip, "bios_chip");
  root.add(biosChip);

  // BIOS chip pins (8 pins on each side)
  for (let side = 0; side < 2; side++) {
    for (let i = 0; i < 4; i++) {
      const pin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.04), matBrushedSteel);
      pin.position.set(2.0 + side * 0.35, pcbH / 2 + 0.06, 4.5 + i * 0.12);
      root.add(pin);
    }
  }

  // 13. Super I/O Controller (QFP package)
  const superIo = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.12, 0.85), matBlackPlastic);
  superIo.position.set(5.5, pcbH / 2 + 0.06, 6.8);
  registerPart(superIo, "super_io");
  root.add(superIo);

  // Super I/O pins (around the edges)
  for (let side = 0; side < 4; side++) {
    for (let i = 0; i < 8; i++) {
      const pin = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.1, 0.04), matBrushedSteel);
      const offset = 0.45;
      if (side === 0) { // Top
        pin.position.set(5.1 + i * 0.1, pcbH / 2 + 0.05, 6.35);
      } else if (side === 1) { // Right
        pin.position.set(5.95, pcbH / 2 + 0.05, 6.4 + i * 0.1);
      } else if (side === 2) { // Bottom
        pin.position.set(5.1 + i * 0.1, pcbH / 2 + 0.05, 7.25);
      } else { // Left
        pin.position.set(5.05, pcbH / 2 + 0.05, 6.4 + i * 0.1);
      }
      root.add(pin);
    }
  }

  // 14. Additional small SMD components scattered around
  const smdPositions = [
    [1.5, 5.5], [3.0, 5.8], [4.5, 5.2],
    [-1.5, 6.0], [-3.0, 5.5], [-4.5, 6.2],
    [2.0, -2.0], [4.0, -1.5], [6.0, -2.5],
    [-2.0, 3.0], [-4.0, 2.5], [-6.0, 3.5]
  ];
  smdPositions.forEach(([sx, sz]) => {
    const smd = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.08, 0.12), matBlackPlastic);
    smd.position.set(sx, pcbH / 2 + 0.04, sz);
    root.add(smd);
  });

  // 15. System panel LED headers
  const sysPanelLed = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.55, 0.55), matBlackPlastic);
  sysPanelLed.position.set(7.2, pcbH / 2 + 0.275, 6.8);
  root.add(sysPanelLed);

  return { root, interactiveMeshes };
}
