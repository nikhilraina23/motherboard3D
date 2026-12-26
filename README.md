# POWERX ZS H81 V3.1 — 360° Interactive 3D Motherboard Website

An interactive **Three.js** web application showcasing a 360° rotating 3D model of the **POWERX ZS H81 V3.1** Micro-ATX motherboard recreated from all 7 reference angles.

## Features
- **Full 360° Orbit & Zoom** powered by Three.js `OrbitControls`.
- **7 Camera Angle Presets** matching the reference views:
  1. Top / Front (Overhead)
  2. Back (Underside with Steel CPU Backplate & Solder Joints)
  3. Rear I/O Panel (USB 2.0, HDMI, VGA, USB 3.0, RJ45, 3-in-1 Audio)
  4. Front (24-Pin ATX Power, SATA, DDR3 DIMM Slots)
  5. Left Side (PCIe x16, PCIe x1, Chipset Heatsink)
  6. Right Side (VRM Stage, 4-Pin ATX 12V)
  7. Angled Underside
- **Interactive Component Inspector**: Click on any component (CPU Socket, RAM Slots, Chipset Heatsink, M.2 NVMe Slot, PCIe x16, VRM, Rear I/O, CMOS Battery) to view specs.
- **Auto-Rotate & Wireframe** toggle controls.

## How to Run Locally
1. Unzip `powerx_h81_3d_motherboard.zip`.
2. Double-click `index.html` to open it in any modern browser (Chrome, Edge, Firefox, Safari).
   - *Note*: An internet connection is required on first load to fetch Three.js from CDN.
