import path from 'node:path';
import * as THREE from 'three';
import { exportGroupToGLB } from './glb_writer.mjs';

const OUT_DIR = path.resolve('public/assets/models');

function centerAndGround(group) {
  group.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(group);
  const center = box.getCenter(new THREE.Vector3());
  group.position.x -= center.x;
  group.position.z -= center.z;
  group.position.y -= box.min.y;
  group.updateMatrixWorld(true);
  return group;
}

/**
 * 1. Mari-inspired seated votive statue (Educational 3D reconstruction)
 */
function buildMariVotiveStatue() {
  const g = new THREE.Group();
  g.name = 'MariVotiveStatueEducational';

  const alabaster = new THREE.MeshStandardMaterial({
    name: 'AlabasterGypsum',
    color: 0xdcccb0,
    roughness: 0.62,
    metalness: 0.02,
  });
  const alabasterWarm = new THREE.MeshStandardMaterial({
    name: 'AlabasterSkirt',
    color: 0xd2be9b,
    roughness: 0.72,
    metalness: 0.02,
  });
  const alabasterDark = new THREE.MeshStandardMaterial({
    name: 'AlabasterRecess',
    color: 0xb9a27e,
    roughness: 0.78,
    metalness: 0.02,
  });
  const lapis = new THREE.MeshStandardMaterial({
    name: 'LapisLazuliInlay',
    color: 0x1e3876,
    roughness: 0.25,
    metalness: 0.08,
  });
  const shell = new THREE.MeshStandardMaterial({
    name: 'ShellInlay',
    color: 0xf4eee0,
    roughness: 0.28,
    metalness: 0.02,
  });
  const plinthMat = new THREE.MeshStandardMaterial({
    name: 'DarkSlatePlinth',
    color: 0x262420,
    roughness: 0.55,
    metalness: 0.18,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    name: 'BrushedBrassTrim',
    color: 0xc5a46d,
    roughness: 0.3,
    metalness: 0.85,
  });

  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.12, 1.18), plinthMat);
  plinth.position.y = 0.06;
  plinth.name = 'BasePlinth';
  g.add(plinth);

  const brassTrim = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.025, 1.12), brassMat);
  brassTrim.position.y = 0.132;
  brassTrim.name = 'PlinthBrassTrim';
  g.add(brassTrim);

  const stoolBase = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.46, 0.52, 24), alabasterDark);
  stoolBase.position.set(0, 0.4, -0.05);
  stoolBase.scale.set(1.0, 1.0, 0.92);
  stoolBase.name = 'WovenStool';
  g.add(stoolBase);

  for (let i = 0; i < 4; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.43 - i * 0.008, 0.022, 8, 28), alabasterWarm);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0.2 + i * 0.125, -0.05);
    ring.scale.set(1.0, 0.92, 1.0);
    ring.name = `StoolBand_${i}`;
    g.add(ring);
  }

  const skirtProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.42, 0.0),
    new THREE.Vector2(0.44, 0.16),
    new THREE.Vector2(0.41, 0.34),
    new THREE.Vector2(0.36, 0.48),
    new THREE.Vector2(0.28, 0.58),
    new THREE.Vector2(0.0, 0.58),
  ];
  const skirt = new THREE.Mesh(new THREE.LatheGeometry(skirtProfile, 28), alabasterWarm);
  skirt.position.set(0, 0.145, 0.08);
  skirt.scale.set(1.0, 1.0, 1.06);
  skirt.name = 'KaunakesSkirt';
  g.add(skirt);

  const tuftGeo = new THREE.ConeGeometry(0.052, 0.14, 7);
  for (let tier = 0; tier < 4; tier++) {
    const y = 0.23 + tier * 0.12;
    const rad = 0.435 - tier * 0.025;
    const count = 16 - tier;
    for (let j = 0; j < count; j++) {
      const ang = (j / count) * Math.PI * 2;
      const tuft = new THREE.Mesh(tuftGeo, tier % 2 === 0 ? alabaster : alabasterWarm);
      tuft.position.set(Math.sin(ang) * rad, y, 0.08 + Math.cos(ang) * rad * 1.04);
      tuft.rotation.x = Math.PI + Math.cos(ang) * 0.08;
      tuft.rotation.z = Math.sin(ang) * 0.08;
      tuft.name = `Tuft_${tier}_${j}`;
      g.add(tuft);
    }
  }

  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.042, 10, 28), alabasterDark);
  belt.rotation.x = Math.PI / 2;
  belt.position.set(0, 0.72, 0.01);
  belt.scale.set(1.08, 0.85, 1.0);
  belt.name = 'WaistBelt';
  g.add(belt);

  const torsoProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.24, 0.0),
    new THREE.Vector2(0.27, 0.18),
    new THREE.Vector2(0.31, 0.36),
    new THREE.Vector2(0.33, 0.48),
    new THREE.Vector2(0.28, 0.56),
    new THREE.Vector2(0.13, 0.62),
    new THREE.Vector2(0.0, 0.62),
  ];
  const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoProfile, 26), alabaster);
  torso.position.set(0, 0.72, 0.0);
  torso.scale.set(1.06, 1.0, 0.74);
  torso.name = 'Torso';
  g.add(torso);

  for (const side of [-1, 1]) {
    const armCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.3, 1.21, 0.01),
      new THREE.Vector3(side * 0.38, 0.99, 0.09),
      new THREE.Vector3(side * 0.25, 0.95, 0.24),
      new THREE.Vector3(side * 0.03, 0.98, 0.27),
    ]);
    const arm = new THREE.Mesh(new THREE.TubeGeometry(armCurve, 18, 0.068, 12, false), alabaster);
    arm.name = side < 0 ? 'LeftArm' : 'RightArm';
    g.add(arm);

    const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.088, 14, 12), alabaster);
    shoulderCap.position.set(side * 0.3, 1.21, 0.01);
    shoulderCap.name = side < 0 ? 'LeftShoulder' : 'RightShoulder';
    g.add(shoulderCap);
  }

  const hands = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.11, 0.11), alabasterWarm);
  hands.position.set(0, 0.99, 0.29);
  hands.name = 'ClaspedHands';
  g.add(hands);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.125, 0.14, 18), alabaster);
  neck.position.set(0, 1.38, 0.0);
  neck.name = 'Neck';
  g.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.185, 24, 20), alabaster);
  head.scale.set(0.88, 1.12, 0.94);
  head.position.set(0, 1.62, 0.015);
  head.name = 'Head';
  g.add(head);

  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.085, 0.055), alabasterWarm);
    ear.position.set(side * 0.158, 1.61, 0.01);
    ear.name = side < 0 ? 'LeftEar' : 'RightEar';
    g.add(ear);
  }

  const beardCore = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 0.24, 16), alabasterDark);
  beardCore.position.set(0, 1.44, 0.115);
  beardCore.scale.set(1.05, 1.0, 0.56);
  beardCore.name = 'BeardCore';
  g.add(beardCore);

  for (let i = -3; i <= 3; i++) {
    const lock = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.012, 0.25, 8), alabasterWarm);
    lock.position.set(i * 0.028, 1.44, 0.168 - Math.abs(i) * 0.01);
    lock.name = `BeardLock_${i + 3}`;
    g.add(lock);
  }

  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.085, 4), alabaster);
  nose.rotation.x = Math.PI * 0.15;
  nose.rotation.y = Math.PI * 0.25;
  nose.position.set(0, 1.62, 0.19);
  nose.name = 'Nose';
  g.add(nose);

  for (const side of [-1, 1]) {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.036, 14, 10), shell);
    sclera.scale.set(1.18, 0.85, 0.55);
    sclera.position.set(side * 0.068, 1.665, 0.164);
    sclera.name = side < 0 ? 'LeftEyeShell' : 'RightEyeShell';
    g.add(sclera);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.021, 12, 10), lapis);
    iris.scale.set(1.0, 1.0, 0.45);
    iris.position.set(side * 0.068, 1.665, 0.181);
    iris.name = side < 0 ? 'LeftEyeLapis' : 'RightEyeLapis';
    g.add(iris);

    const brow = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.011, 8, 14, Math.PI), lapis);
    brow.position.set(side * 0.066, 1.69, 0.164);
    brow.name = side < 0 ? 'LeftBrow' : 'RightBrow';
    g.add(brow);
  }

  return centerAndGround(g);
}

/**
 * 2. Cuneiform clay tablet inspired by Ebla / Ugarit archives (Educational 3D reconstruction)
 */
function buildCuneiformTablet() {
  const g = new THREE.Group();
  g.name = 'CuneiformTabletEducational';

  const clay = new THREE.MeshStandardMaterial({
    name: 'BakedTerracottaClay',
    color: 0xc29368,
    roughness: 0.84,
    metalness: 0.02,
  });
  const clayDark = new THREE.MeshStandardMaterial({
    name: 'IncisedWedgeClay',
    color: 0x6f4b2f,
    roughness: 0.9,
    metalness: 0.02,
  });
  const clayEdge = new THREE.MeshStandardMaterial({
    name: 'SmoothedRimClay',
    color: 0xb18257,
    roughness: 0.78,
    metalness: 0.02,
  });
  const bronze = new THREE.MeshStandardMaterial({
    name: 'DisplayStandBronze',
    color: 0x45382b,
    roughness: 0.36,
    metalness: 0.82,
  });
  const brass = new THREE.MeshStandardMaterial({
    name: 'BrassCradleTip',
    color: 0xc5a46d,
    roughness: 0.3,
    metalness: 0.88,
  });

  // Pillow-shaped tablet using subdivided box deformed smoothly on edges and faces
  const tabGeo = new THREE.BoxGeometry(1.42, 1.72, 0.28, 18, 22, 6);
  const pos = tabGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i);
    let z = pos.getZ(i);
    const nx = x / 0.71;
    const ny = y / 0.86;
    const pillow = Math.max(0.28, 1.0 - 0.38 * nx * nx - 0.34 * ny * ny);
    // Slightly rounded organic silhouette
    x *= 1.0 - 0.055 * ny * ny;
    y *= 1.0 - 0.04 * nx * nx;
    z *= pillow * 1.18;
    // Deterministic subtle clay ripple
    z += Math.sin(x * 7.2 + y * 5.4) * 0.004;
    pos.setXYZ(i, x, y, z);
  }
  tabGeo.computeVertexNormals();

  const tabletGroup = new THREE.Group();
  tabletGroup.name = 'TabletBody';
  const tabletMesh = new THREE.Mesh(tabGeo, clay);
  tabletMesh.name = 'ClaySlab';
  tabletGroup.add(tabletMesh);

  // Subtle column & register dividers on front (+Z) and back (-Z)
  const wedgeGeo = new THREE.ConeGeometry(0.017, 0.058, 3);
  const seedRand = (s) => {
    const x = Math.sin(s * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };

  for (const faceZ of [1, -1]) {
    // 3 columns ruled vertically
    for (const cx of [-0.21, 0.21]) {
      const rule = new THREE.Mesh(new THREE.BoxGeometry(0.012, 1.38, 0.014), clayDark);
      const nx = cx / 0.71;
      const surfaceZ = faceZ * (0.14 * 1.18 * (1 - 0.38 * nx * nx) + 0.003);
      rule.position.set(cx, 0, surfaceZ);
      rule.name = `ColumnRule_${faceZ > 0 ? 'F' : 'B'}_${cx > 0 ? 'R' : 'L'}`;
      tabletGroup.add(rule);
    }

    // Horizontal line dividers
    for (let row = 0; row < 10; row++) {
      const ry = -0.62 + row * 0.138;
      const ny = ry / 0.86;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.008, 0.012), clayEdge);
      bar.position.set(0, ry, faceZ * (0.14 * 1.18 * (1 - 0.34 * ny * ny) + 0.002));
      bar.name = `RowLine_${faceZ > 0 ? 'F' : 'B'}_${row}`;
      tabletGroup.add(bar);
    }

    // Stylized 3D cuneiform wedges in 3 columns x 9 rows
    let idx = faceZ > 0 ? 1 : 500;
    const cols = [-0.45, 0.0, 0.45];
    for (let c = 0; c < cols.length; c++) {
      for (let r = 0; r < 9; r++) {
        const ry = -0.55 + r * 0.138;
        const count = 2 + Math.floor(seedRand(idx++) * 3);
        for (let k = 0; k < count; k++) {
          const rx = cols[c] - 0.12 + k * 0.078 + (seedRand(idx++) - 0.5) * 0.02;
          const nx = rx / 0.71;
          const ny = ry / 0.86;
          const surfZ = 0.14 * 1.18 * Math.max(0.28, 1.0 - 0.38 * nx * nx - 0.34 * ny * ny);
          const wedge = new THREE.Mesh(wedgeGeo, clayDark);
          const angle = Math.floor(seedRand(idx++) * 4) * (Math.PI / 4) - Math.PI / 4;
          wedge.position.set(rx, ry, faceZ * (surfZ + 0.002));
          wedge.rotation.z = angle;
          wedge.rotation.x = faceZ > 0 ? 0.15 : -0.15;
          wedge.scale.set(1.0, 0.9 + seedRand(idx++) * 0.35, 0.55);
          wedge.name = `Wedge_${faceZ > 0 ? 'F' : 'B'}_${c}_${r}_${k}`;
          tabletGroup.add(wedge);
        }
      }
    }
  }

  // Slight backward tilt on display cradle
  tabletGroup.position.set(0, 1.0, 0.02);
  tabletGroup.rotation.x = -0.2;
  g.add(tabletGroup);

  // Museum angled bronze stand + brass front feet
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.08, 0.92), bronze);
  basePlate.position.set(0, 0.04, 0.06);
  basePlate.name = 'StandBase';
  g.add(basePlate);

  const brassBorder = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.018, 0.88), brass);
  brassBorder.position.set(0, 0.085, 0.06);
  brassBorder.name = 'StandTrim';
  g.add(brassBorder);

  for (const side of [-1, 1]) {
    const frontArm = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.025, 0.28, 10), bronze);
    frontArm.position.set(side * 0.38, 0.2, 0.28);
    frontArm.rotation.x = -0.18;
    frontArm.name = `FrontLip_${side}`;
    g.add(frontArm);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), brass);
    tip.position.set(side * 0.38, 0.33, 0.255);
    tip.name = `FrontTip_${side}`;
    g.add(tip);

    const rearSupport = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.86, 10), bronze);
    rearSupport.position.set(side * 0.38, 0.45, -0.24);
    rearSupport.rotation.x = 0.26;
    rearSupport.name = `RearSupport_${side}`;
    g.add(rearSupport);
  }

  return centerAndGround(g);
}

/**
 * 3. Baal-inspired limestone stele (Educational 3D reconstruction for Ugarit hall)
 */
function buildBaalStele() {
  const g = new THREE.Group();
  g.name = 'BaalSteleEducational';

  const limestone = new THREE.MeshStandardMaterial({
    name: 'UgaritLimestone',
    color: 0xd9cbb2,
    roughness: 0.82,
    metalness: 0.02,
  });
  const reliefStone = new THREE.MeshStandardMaterial({
    name: 'CarvedReliefLimestone',
    color: 0xe6dbc4,
    roughness: 0.72,
    metalness: 0.02,
  });
  const weatheredStone = new THREE.MeshStandardMaterial({
    name: 'WeatheredLimestoneBase',
    color: 0xb7a689,
    roughness: 0.88,
    metalness: 0.02,
  });
  const plinthMat = new THREE.MeshStandardMaterial({
    name: 'DarkMuseumBase',
    color: 0x262420,
    roughness: 0.56,
    metalness: 0.16,
  });
  const goldAccent = new THREE.MeshStandardMaterial({
    name: 'SubtleBronzeLightning',
    color: 0xc5a46d,
    roughness: 0.35,
    metalness: 0.72,
  });

  // Museum base + stepped stone footing
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.14, 0.76), plinthMat);
  plinth.position.y = 0.07;
  plinth.name = 'MuseumPlinth';
  g.add(plinth);

  const footing = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.16, 0.54), weatheredStone);
  footing.position.y = 0.22;
  footing.name = 'SteleFooting';
  g.add(footing);

  // Rounded-top arched limestone stele slab (ExtrudeGeometry with bevel)
  const slabShape = new THREE.Shape();
  slabShape.moveTo(-0.44, 0);
  slabShape.lineTo(0.44, 0);
  slabShape.lineTo(0.4, 1.56);
  slabShape.absarc(0, 1.56, 0.4, 0, Math.PI, false);
  slabShape.closePath();

  const slabGeo = new THREE.ExtrudeGeometry(slabShape, {
    depth: 0.28,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 3,
    curveSegments: 24,
  });
  const slab = new THREE.Mesh(slabGeo, limestone);
  slab.position.set(0, 0.29, -0.14);
  slab.name = 'SteleSlab';
  g.add(slab);

  const faceZ = 0.185;

  // Lower carved frieze with sea/wave register
  const lowerBand = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.24, 0.04), weatheredStone);
  lowerBand.position.set(0, 0.45, faceZ - 0.01);
  lowerBand.name = 'WaveRegisterBand';
  g.add(lowerBand);

  for (let i = 0; i < 6; i++) {
    const wave = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.018, 8, 14, Math.PI), reliefStone);
    wave.position.set(-0.32 + i * 0.128, 0.42, faceZ + 0.01);
    wave.name = `WaveCrest_${i}`;
    g.add(wave);
  }

  // Stylized raised-relief figure (striding storm deity archetype)
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.09, 0.34, 12), reliefStone);
  torso.scale.set(1.05, 1.0, 0.38);
  torso.position.set(0.0, 1.15, faceZ + 0.015);
  torso.name = 'DeityTorsoRelief';
  g.add(torso);

  const kilt = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.32, 4), reliefStone);
  kilt.rotation.y = Math.PI / 4;
  kilt.scale.set(1.15, 1.0, 0.34);
  kilt.position.set(0.0, 0.89, faceZ + 0.014);
  kilt.name = 'PleatedKiltRelief';
  g.add(kilt);

  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.07), goldAccent);
  belt.position.set(0.0, 1.01, faceZ + 0.02);
  belt.name = 'BeltRelief';
  g.add(belt);

  // Striding legs
  const legL = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.34, 0.055), reliefStone);
  legL.position.set(-0.1, 0.72, faceZ + 0.012);
  legL.rotation.z = -0.24;
  legL.name = 'RearLegRelief';
  g.add(legL);

  const legR = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.34, 0.055), reliefStone);
  legR.position.set(0.12, 0.72, faceZ + 0.012);
  legR.rotation.z = 0.28;
  legR.name = 'FrontLegRelief';
  g.add(legR);

  // Head + tall horned conical helmet
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 12), reliefStone);
  head.scale.set(0.95, 1.15, 0.45);
  head.position.set(0.01, 1.41, faceZ + 0.018);
  head.name = 'HeadRelief';
  g.add(head);

  const helm = new THREE.Mesh(new THREE.ConeGeometry(0.105, 0.32, 12), reliefStone);
  helm.scale.set(1.0, 1.0, 0.45);
  helm.position.set(0.0, 1.62, faceZ + 0.02);
  helm.name = 'ConicalHelmetRelief';
  g.add(helm);

  for (const side of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 8, 14, Math.PI * 0.7), goldAccent);
    horn.position.set(side * 0.075, 1.54, faceZ + 0.032);
    horn.rotation.z = side > 0 ? -0.45 : Math.PI * 0.85;
    horn.name = `HelmetHorn_${side}`;
    g.add(horn);
  }

  // Raised right arm holding mace above head
  const rearArm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, 0.055), reliefStone);
  rearArm.position.set(-0.18, 1.46, faceZ + 0.014);
  rearArm.rotation.z = -0.35;
  rearArm.name = 'RaisedArmRelief';
  g.add(rearArm);

  const mace = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.042, 0.052), goldAccent);
  mace.position.set(-0.08, 1.68, faceZ + 0.024);
  mace.rotation.z = 0.24;
  mace.name = 'MaceRelief';
  g.add(mace);

  // Forward left arm holding stylized branching lightning-spear
  const fwdArm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.058, 0.055), reliefStone);
  fwdArm.position.set(0.18, 1.24, faceZ + 0.016);
  fwdArm.rotation.z = -0.18;
  fwdArm.name = 'ForwardArmRelief';
  g.add(fwdArm);

  const spear = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 1.18, 8), goldAccent);
  spear.position.set(0.28, 1.18, faceZ + 0.026);
  spear.rotation.z = 0.08;
  spear.name = 'ThunderboltSpearShaft';
  g.add(spear);

  const branchCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.26, 1.38, faceZ + 0.028),
    new THREE.Vector3(0.34, 1.54, faceZ + 0.028),
    new THREE.Vector3(0.25, 1.72, faceZ + 0.028),
  ]);
  const branch = new THREE.Mesh(new THREE.TubeGeometry(branchCurve, 12, 0.016, 8, false), goldAccent);
  branch.name = 'ThunderboltBranch';
  g.add(branch);

  return centerAndGround(g);
}

/**
 * 4. Simplified ancient Syrian temple / palace facade (Educational 3D reconstruction for Palmyra hall)
 */
function buildPalmyraTempleFacade() {
  const g = new THREE.Group();
  g.name = 'PalmyraTempleFacadeEducational';

  const sandstone = new THREE.MeshStandardMaterial({
    name: 'PalmyreneSandstone',
    color: 0xd9bf94,
    roughness: 0.78,
    metalness: 0.02,
  });
  const sandstoneLight = new THREE.MeshStandardMaterial({
    name: 'TrimLimestone',
    color: 0xe6d4b3,
    roughness: 0.68,
    metalness: 0.02,
  });
  const sandstoneShadow = new THREE.MeshStandardMaterial({
    name: 'RecessedStone',
    color: 0x9b825d,
    roughness: 0.86,
    metalness: 0.02,
  });
  const doorwayDark = new THREE.MeshStandardMaterial({
    name: 'SanctuaryRecess',
    color: 0x221d17,
    roughness: 0.92,
    metalness: 0.04,
  });
  const bronzeAccent = new THREE.MeshStandardMaterial({
    name: 'PedimentRosetteBronze',
    color: 0xc5a46d,
    roughness: 0.34,
    metalness: 0.78,
  });

  // 3-step stylobate podium
  for (let i = 0; i < 3; i++) {
    const w = 3.2 - i * 0.18;
    const d = 1.75 - i * 0.16;
    const step = new THREE.Mesh(new THREE.BoxGeometry(w, 0.11, d), i === 0 ? sandstoneShadow : sandstone);
    step.position.y = 0.055 + i * 0.11;
    step.name = `StylobateStep_${i}`;
    g.add(step);
  }
  const deckY = 0.33;

  // Main cella rear wall with carved corner pilasters
  const cellaWall = new THREE.Mesh(new THREE.BoxGeometry(2.68, 1.56, 0.48), sandstone);
  cellaWall.position.set(0, deckY + 0.78, -0.34);
  cellaWall.name = 'CellaFacadeWall';
  g.add(cellaWall);

  // Recessed grand sanctuary doorway
  const doorVoid = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.06, 0.12), doorwayDark);
  doorVoid.position.set(0, deckY + 0.53, -0.09);
  doorVoid.name = 'SanctuaryDoorVoid';
  g.add(doorVoid);

  for (const sx of [-1, 1]) {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.12, 0.12), sandstoneLight);
    jamb.position.set(sx * 0.39, deckY + 0.56, -0.08);
    jamb.name = `DoorJamb_${sx}`;
    g.add(jamb);
  }
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.13, 0.18), sandstoneLight);
  lintel.position.set(0, deckY + 1.15, -0.07);
  lintel.name = 'DoorLintel';
  g.add(lintel);

  const doorCornice = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.07, 0.24), sandstoneLight);
  doorCornice.position.set(0, deckY + 1.24, -0.05);
  doorCornice.name = 'DoorCornice';
  g.add(doorCornice);

  // 4 freestanding columns across portico front
  const colPositions = [-1.05, -0.38, 0.38, 1.05];
  colPositions.forEach((cx, idx) => {
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.09, 0.32), sandstoneLight);
    plinth.position.set(cx, deckY + 0.045, 0.42);
    plinth.name = `ColPlinth_${idx}`;
    g.add(plinth);

    const torus = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.028, 8, 20), sandstoneLight);
    torus.rotation.x = Math.PI / 2;
    torus.position.set(cx, deckY + 0.1, 0.42);
    torus.name = `ColTorus_${idx}`;
    g.add(torus);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.125, 1.24, 16), sandstone);
    shaft.position.set(cx, deckY + 0.72, 0.42);
    shaft.name = `ColShaft_${idx}`;
    g.add(shaft);

    const capBell = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.105, 0.16, 12), sandstoneLight);
    capBell.position.set(cx, deckY + 1.42, 0.42);
    capBell.name = `ColCapitalBell_${idx}`;
    g.add(capBell);

    const abacus = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.055, 0.34), sandstoneLight);
    abacus.position.set(cx, deckY + 1.525, 0.42);
    abacus.name = `ColAbacus_${idx}`;
    g.add(abacus);
  });

  // Side colonnade return walls
  for (const sx of [-1, 1]) {
    const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.56, 0.22), sandstoneLight);
    pilaster.position.set(sx * 1.24, deckY + 0.78, -0.05);
    pilaster.name = `CornerPilaster_${sx}`;
    g.add(pilaster);
  }

  // Entablature (architrave + frieze + dentil cornice)
  const architrave = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.14, 1.18), sandstone);
  architrave.position.set(0, deckY + 1.62, 0.06);
  architrave.name = 'Architrave';
  g.add(architrave);

  const frieze = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.16, 1.12), sandstoneShadow);
  frieze.position.set(0, deckY + 1.77, 0.06);
  frieze.name = 'Frieze';
  g.add(frieze);

  for (let i = -5; i <= 5; i++) {
    const block = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.11, 0.05), sandstoneLight);
    block.position.set(i * 0.24, deckY + 1.77, 0.635);
    block.name = `FriezeMetope_${i + 5}`;
    g.add(block);
  }

  const cornice = new THREE.Mesh(new THREE.BoxGeometry(3.04, 0.1, 1.3), sandstoneLight);
  cornice.position.set(0, deckY + 1.9, 0.07);
  cornice.name = 'Cornice';
  g.add(cornice);

  // Triangular classical pediment
  const pedShape = new THREE.Shape();
  pedShape.moveTo(-1.46, 0);
  pedShape.lineTo(1.46, 0);
  pedShape.lineTo(0, 0.64);
  pedShape.closePath();

  const pedGeo = new THREE.ExtrudeGeometry(pedShape, {
    depth: 1.12,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 2,
  });
  const pediment = new THREE.Mesh(pedGeo, sandstone);
  pediment.position.set(0, deckY + 1.95, -0.5);
  pediment.name = 'TriangularPediment';
  g.add(pediment);

  // Central bronze medallion inside tympanum
  const rosette = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 16), bronzeAccent);
  rosette.rotation.x = Math.PI / 2;
  rosette.position.set(0, deckY + 2.18, 0.65);
  rosette.name = 'TympanumRosette';
  g.add(rosette);

  return centerAndGround(g);
}

/**
 * 5. Roman-Syrian architectural stone arch & Corinthian columns (Educational 3D reconstruction)
 */
function buildRomanSyriaArch() {
  const g = new THREE.Group();
  g.name = 'RomanSyriaArchEducational';

  const basalt = new THREE.MeshStandardMaterial({
    name: 'SyrianBasaltPodium',
    color: 0x3b3834,
    roughness: 0.8,
    metalness: 0.06,
  });
  const limestone = new THREE.MeshStandardMaterial({
    name: 'RomanLimestone',
    color: 0xdccbb1,
    roughness: 0.74,
    metalness: 0.02,
  });
  const limestoneBright = new THREE.MeshStandardMaterial({
    name: 'CarvedCorniceStone',
    color: 0xeae0cd,
    roughness: 0.64,
    metalness: 0.02,
  });
  const stoneDeep = new THREE.MeshStandardMaterial({
    name: 'VaultRecessStone',
    color: 0xa59277,
    roughness: 0.85,
    metalness: 0.02,
  });

  // Flanking stone piers seated on basalt podiums
  for (const sx of [-1, 1]) {
    const podium = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.36, 0.94), basalt);
    podium.position.set(sx * 0.96, 0.18, 0);
    podium.name = `PierPodium_${sx}`;
    g.add(podium);

    const pier = new THREE.Mesh(new THREE.BoxGeometry(0.74, 1.38, 0.8), limestone);
    pier.position.set(sx * 0.96, 1.05, 0);
    pier.name = `ArchPier_${sx}`;
    g.add(pier);

    const impost = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.12, 0.9), limestoneBright);
    impost.position.set(sx * 0.96, 1.72, 0);
    impost.name = `ImpostMolding_${sx}`;
    g.add(impost);

    // Engaged Corinthian-inspired column on front face of each pier
    const colBase = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, 0.32), limestoneBright);
    colBase.position.set(sx * 0.96, 0.41, 0.42);
    colBase.name = `ColBase_${sx}`;
    g.add(colBase);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.128, 1.56, 16), limestoneBright);
    shaft.position.set(sx * 0.96, 1.24, 0.42);
    shaft.name = `EngagedColumn_${sx}`;
    g.add(shaft);

    // Two-tier carved acanthus capital
    const cap1 = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.115, 0.12, 10), limestone);
    cap1.position.set(sx * 0.96, 2.08, 0.42);
    cap1.name = `CapitalLower_${sx}`;
    g.add(cap1);

    const cap2 = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.14, 0.12, 10), limestoneBright);
    cap2.position.set(sx * 0.96, 2.18, 0.42);
    cap2.name = `CapitalUpper_${sx}`;
    g.add(cap2);

    const abacus = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 0.36), limestoneBright);
    abacus.position.set(sx * 0.96, 2.27, 0.42);
    abacus.name = `CapitalAbacus_${sx}`;
    g.add(abacus);
  }

  // Semicircular spandrel wall with true arch cutout (ExtrudeGeometry)
  const spandrel = new THREE.Shape();
  spandrel.moveTo(-1.33, 1.72);
  spandrel.lineTo(-0.62, 1.72);
  spandrel.absarc(0, 1.72, 0.62, Math.PI, 0, true);
  spandrel.lineTo(1.33, 1.72);
  spandrel.lineTo(1.33, 2.48);
  spandrel.lineTo(-1.33, 2.48);
  spandrel.closePath();

  const spandrelGeo = new THREE.ExtrudeGeometry(spandrel, {
    depth: 0.78,
    bevelEnabled: false,
    curveSegments: 28,
  });
  const spandrelMesh = new THREE.Mesh(spandrelGeo, limestone);
  spandrelMesh.position.set(0, 0, -0.39);
  spandrelMesh.name = 'ArchSpandrelWall';
  g.add(spandrelMesh);

  // 11 true radial voussoir stones + proud keystone
  const vCount = 11;
  for (let i = 0; i < vCount; i++) {
    const isKey = i === 5;
    const t = (i + 0.5) / vCount;
    const ang = Math.PI - t * Math.PI;
    const rad = isKey ? 0.75 : 0.7;
    const block = new THREE.Mesh(
      new THREE.BoxGeometry(isKey ? 0.2 : 0.16, isKey ? 0.32 : 0.22, isKey ? 0.9 : 0.84),
      isKey ? limestoneBright : i % 2 === 0 ? limestoneBright : stoneDeep
    );
    block.position.set(Math.cos(ang) * rad, 1.72 + Math.sin(ang) * rad, 0);
    block.rotation.z = ang - Math.PI / 2;
    block.name = isKey ? 'Keystone' : `Voussoir_${i}`;
    g.add(block);
  }

  // Entablature & projecting Roman dentil cornice
  const frieze = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.18, 0.96), stoneDeep);
  frieze.position.set(0, 2.57, 0);
  frieze.name = 'EntablatureFrieze';
  g.add(frieze);

  const cornice = new THREE.Mesh(new THREE.BoxGeometry(3.08, 0.12, 1.12), limestoneBright);
  cornice.position.set(0, 2.72, 0.04);
  cornice.name = 'ProjectingCornice';
  g.add(cornice);

  const attic = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.22, 0.86), limestone);
  attic.position.set(0, 2.89, 0);
  attic.name = 'AtticParapet';
  g.add(attic);

  return centerAndGround(g);
}

/**
 * 6. Simplified ablaq pointed arch & geometric muqarnas portal (Educational 3D reconstruction for Islamic hall)
 */
function buildIslamicMuqarnasArch() {
  const g = new THREE.Group();
  g.name = 'IslamicMuqarnasArchEducational';

  const limestone = new THREE.MeshStandardMaterial({
    name: 'AblaqLimestone',
    color: 0xeadcc2,
    roughness: 0.72,
    metalness: 0.02,
  });
  const basalt = new THREE.MeshStandardMaterial({
    name: 'AblaqBasalt',
    color: 0x2f2d2b,
    roughness: 0.76,
    metalness: 0.06,
  });
  const ochre = new THREE.MeshStandardMaterial({
    name: 'AblaqOchreStone',
    color: 0xc2935d,
    roughness: 0.72,
    metalness: 0.04,
  });
  const nicheDark = new THREE.MeshStandardMaterial({
    name: 'IwanRecessShadow',
    color: 0x1e1a15,
    roughness: 0.9,
    metalness: 0.05,
  });
  const brass = new THREE.MeshStandardMaterial({
    name: 'GeometricMedallionBrass',
    color: 0xc5a46d,
    roughness: 0.28,
    metalness: 0.86,
  });

  // Alternating ablaq stone courses flanking a recessed pointed portal
  const courseCount = 12;
  for (let i = 0; i < courseCount; i++) {
    const mat = i % 3 === 1 ? basalt : i % 3 === 2 ? ochre : limestone;
    for (const sx of [-1, 1]) {
      const stone = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.19, 0.74), mat);
      stone.position.set(sx * 0.96, 0.1 + i * 0.195, 0);
      stone.name = `AblaqCourse_${i}_${sx}`;
      g.add(stone);
    }
  }

  // Deep rear wall recess
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.38, 2.38, 0.22), nicheDark);
  backWall.position.set(0, 1.19, -0.26);
  backWall.name = 'PortalRecessBack';
  g.add(backWall);

  // Twin side engaged marble colonnettes
  for (const sx of [-1, 1]) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.075, 1.38, 16), limestone);
    col.position.set(sx * 0.62, 0.75, 0.26);
    col.name = `Colonnette_${sx}`;
    g.add(col);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.18), ochre);
    cap.position.set(sx * 0.62, 1.48, 0.26);
    cap.name = `ColonnetteCap_${sx}`;
    g.add(cap);
  }

  // Pointed keel-arch frame in alternating ablaq voussoirs
  const pts = 11;
  for (let i = 0; i < pts; i++) {
    const t = i / (pts - 1);
    const ang = Math.PI - t * Math.PI;
    const x = Math.cos(ang) * 0.66;
    const y = 1.54 + Math.sin(ang) * 0.64 + (1 - Math.abs(t - 0.5) * 2) * 0.18;
    const mat = i % 2 === 0 ? basalt : limestone;
    const block = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.36), mat);
    block.position.set(x, y, 0.2);
    block.rotation.z = ang - Math.PI / 2;
    block.name = `AblaqVoussoir_${i}`;
    g.add(block);
  }

  // Tiered geometric muqarnas cells cascading inside the pointed hood
  const tiers = [
    { y: 1.66, r: 0.48, count: 5, z: -0.02 },
    { y: 1.86, r: 0.34, count: 4, z: -0.08 },
    { y: 2.04, r: 0.18, count: 3, z: -0.13 },
  ];
  tiers.forEach((tier, ti) => {
    for (let j = 0; j < tier.count; j++) {
      const f = tier.count === 1 ? 0.5 : j / (tier.count - 1);
      const ang = Math.PI * 0.85 - f * Math.PI * 0.7;
      const cell = new THREE.Mesh(
        new THREE.ConeGeometry(0.11 - ti * 0.015, 0.2, 6),
        (j + ti) % 2 === 0 ? limestone : ochre
      );
      cell.rotation.x = Math.PI;
      cell.position.set(Math.cos(ang) * tier.r, tier.y, tier.z + Math.sin(ang) * 0.14);
      cell.name = `MuqarnasCell_${ti}_${j}`;
      g.add(cell);
    }
  });

  // Top lintel cornice & carved brass geometric rosette medallion
  const header = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.2, 0.86), limestone);
  header.position.set(0, 2.48, 0.02);
  header.name = 'PortalCornice';
  g.add(header);

  const upperBand = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.08, 0.8), basalt);
  upperBand.position.set(0, 2.62, 0.02);
  upperBand.name = 'PortalBasaltBand';
  g.add(upperBand);

  const rosette = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 8), brass);
  rosette.position.set(0, 2.26, 0.38);
  rosette.name = 'GeometricStarMedallion';
  g.add(rosette);

  return centerAndGround(g);
}

/**
 * 7. Traditional Syrian hammered brass vessel on inlaid Damascene octagonal table (Educational 3D reconstruction)
 */
function buildHeritageInlaidVessel() {
  const g = new THREE.Group();
  g.name = 'HeritageInlaidVesselEducational';

  const walnut = new THREE.MeshStandardMaterial({
    name: 'DamasceneWalnut',
    color: 0x3b2619,
    roughness: 0.45,
    metalness: 0.05,
  });
  const pearl = new THREE.MeshStandardMaterial({
    name: 'MotherOfPearlInlay',
    color: 0xf1ece0,
    roughness: 0.2,
    metalness: 0.12,
  });
  const brass = new THREE.MeshStandardMaterial({
    name: 'HammeredBrass',
    color: 0xc8a35a,
    roughness: 0.28,
    metalness: 0.88,
  });
  const copper = new THREE.MeshStandardMaterial({
    name: 'AgedCopperAccent',
    color: 0xa26640,
    roughness: 0.36,
    metalness: 0.82,
  });

  // Octagonal inlaid wooden stand (table top + 8 carved leg panels + pearl inlay triangles)
  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.72, 0.1, 8), walnut);
  tableTop.position.y = 0.44;
  tableTop.name = 'OctagonalTableTop';
  g.add(tableTop);

  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.42, 0.09), walnut);
    leg.position.set(Math.sin(ang) * 0.56, 0.21, Math.cos(ang) * 0.56);
    leg.rotation.y = ang;
    leg.name = `TableLeg_${i}`;
    g.add(leg);

    // Mother-of-pearl geometric diamond inlay around rim
    const inlay = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.035, 0.02), pearl);
    inlay.position.set(Math.sin(ang) * 0.69, 0.44, Math.cos(ang) * 0.69);
    inlay.rotation.y = ang;
    inlay.rotation.z = Math.PI / 4;
    inlay.name = `PearlInlay_${i}`;
    g.add(inlay);
  }

  // Graceful lathe-turned Damascene brass ewer (ibrik)
  const ewerProfile = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.24, 0.0),
    new THREE.Vector2(0.26, 0.05),
    new THREE.Vector2(0.17, 0.14),
    new THREE.Vector2(0.21, 0.22),
    new THREE.Vector2(0.36, 0.42),
    new THREE.Vector2(0.38, 0.56),
    new THREE.Vector2(0.3, 0.74),
    new THREE.Vector2(0.13, 0.94),
    new THREE.Vector2(0.11, 1.16),
    new THREE.Vector2(0.19, 1.32),
    new THREE.Vector2(0.15, 1.36),
    new THREE.Vector2(0.0, 1.36),
  ];
  const ewer = new THREE.Mesh(new THREE.LatheGeometry(ewerProfile, 32), brass);
  ewer.position.set(0, 0.49, 0);
  ewer.name = 'BrassEwerBody';
  g.add(ewer);

  // Copper collar accent rings around belly and neck
  for (const [ry, rad] of [
    [0.64, 0.18],
    [1.06, 0.378],
    [1.42, 0.132],
    [1.72, 0.132],
  ]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.022, 8, 28), copper);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    ring.name = `CollarRing_${ry}`;
    g.add(ring);
  }

  // Domed finial lid
  const lid = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    copper
  );
  lid.position.y = 1.84;
  lid.name = 'DomedLid';
  g.add(lid);

  const finial = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.16, 12), brass);
  finial.position.y = 2.04;
  finial.name = 'LidFinial';
  g.add(finial);

  // Curved S-handle
  const handleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.14, 1.72, 0),
    new THREE.Vector3(-0.46, 1.8, 0),
    new THREE.Vector3(-0.62, 1.44, 0),
    new THREE.Vector3(-0.52, 1.12, 0),
    new THREE.Vector3(-0.34, 1.0, 0),
  ]);
  const handle = new THREE.Mesh(new THREE.TubeGeometry(handleCurve, 24, 0.032, 10, false), copper);
  handle.name = 'EwerHandle';
  g.add(handle);

  // Slender curving pouring spout
  const spoutCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.32, 0.98, 0),
    new THREE.Vector3(0.56, 1.16, 0),
    new THREE.Vector3(0.68, 1.54, 0),
    new THREE.Vector3(0.76, 1.74, 0),
  ]);
  const spout = new THREE.Mesh(new THREE.TubeGeometry(spoutCurve, 22, 0.028, 10, false), brass);
  spout.name = 'EwerSpout';
  g.add(spout);

  return centerAndGround(g);
}

const builders = {
  'mari-votive-statue': { build: buildMariVotiveStatue, meta: { name: 'MariVotiveStatueEducational' } },
  'ebla-archive-tablet': { build: buildCuneiformTablet, meta: { name: 'EblaArchiveTabletEducational' } },
  'ugarit-baal-stele': { build: buildBaalStele, meta: { name: 'UgaritBaalSteleEducational' } },
  'palmyra-temple-facade': { build: buildPalmyraTempleFacade, meta: { name: 'PalmyraTempleFacadeEducational' } },
  'roman-syria-arch': { build: buildRomanSyriaArch, meta: { name: 'RomanSyriaArchEducational' } },
  'islamic-muqarnas-arch': { build: buildIslamicMuqarnasArch, meta: { name: 'IslamicMuqarnasArchEducational' } },
  'heritage-inlaid-vessel': { build: buildHeritageInlaidVessel, meta: { name: 'HeritageInlaidVesselEducational' } },
};

const targets = process.argv.slice(2);
const toBuild = targets.length > 0 ? targets : Object.keys(builders);
for (const key of toBuild) {
  const entry = builders[key];
  if (!entry) throw new Error(`Unknown model key: ${key}`);
  const group = entry.build();
  const report = exportGroupToGLB(group, path.join(OUT_DIR, `${key}.glb`), entry.meta);
  console.log(JSON.stringify(report));
}
