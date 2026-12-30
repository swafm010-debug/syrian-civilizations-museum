import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';

/**
 * Pure-Node spec-compliant glTF 2.0 binary (.glb) writer for Three.js Groups.
 * Exports real 3D geometry (positions, normals, optional vertex colors, indices)
 * and PBR metallic-roughness materials without relying on browser DOM APIs.
 */
export function exportGroupToGLB(rootGroup, outFilePath, meta = {}) {
  rootGroup.updateMatrixWorld(true);

  const chunks = [];
  let byteLength = 0;

  const bufferViews = [];
  const accessors = [];
  const materials = [];
  const materialIndexMap = new Map();
  const meshes = [];
  const nodes = [];

  function pad4(buf) {
    const rem = buf.length % 4;
    if (rem === 0) return buf;
    return Buffer.concat([buf, Buffer.alloc(4 - rem)]);
  }

  function appendBufferView(typedArray, target) {
    const raw = Buffer.from(
      typedArray.buffer,
      typedArray.byteOffset,
      typedArray.byteLength
    );
    const padded = pad4(raw);
    const offset = byteLength;
    chunks.push(padded);
    byteLength += padded.length;
    const bv = {
      buffer: 0,
      byteOffset: offset,
      byteLength: raw.length,
    };
    if (target) bv.target = target;
    const idx = bufferViews.length;
    bufferViews.push(bv);
    return idx;
  }

  function getOrAddMaterial(mat) {
    const key = mat.uuid;
    if (materialIndexMap.has(key)) return materialIndexMap.get(key);

    const color = mat.color ? mat.color.clone() : new THREE.Color(0xffffff);
    const alpha = typeof mat.opacity === 'number' ? mat.opacity : 1;
    const pbr = {
      baseColorFactor: [
        +color.r.toFixed(4),
        +color.g.toFixed(4),
        +color.b.toFixed(4),
        +alpha.toFixed(4),
      ],
      metallicFactor:
        typeof mat.metalness === 'number' ? +mat.metalness.toFixed(4) : 0,
      roughnessFactor:
        typeof mat.roughness === 'number' ? +mat.roughness.toFixed(4) : 0.8,
    };

    const gltfMat = {
      name: mat.name || `Material_${materials.length}`,
      pbrMetallicRoughness: pbr,
    };

    if (mat.emissive && (mat.emissive.r > 0 || mat.emissive.g > 0 || mat.emissive.b > 0)) {
      const ei = typeof mat.emissiveIntensity === 'number' ? mat.emissiveIntensity : 1;
      gltfMat.emissiveFactor = [
        Math.min(1, +(mat.emissive.r * ei).toFixed(4)),
        Math.min(1, +(mat.emissive.g * ei).toFixed(4)),
        Math.min(1, +(mat.emissive.b * ei).toFixed(4)),
      ];
    }

    if (mat.side === THREE.DoubleSide) {
      gltfMat.doubleSided = true;
    }

    if (mat.transparent && alpha < 1) {
      gltfMat.alphaMode = 'BLEND';
    }

    const idx = materials.length;
    materials.push(gltfMat);
    materialIndexMap.set(key, idx);
    return idx;
  }

  let totalVertices = 0;
  let totalTriangles = 0;
  const _pos = new THREE.Vector3();
  const _nrm = new THREE.Vector3();
  const _nrmMat = new THREE.Matrix3();
  const overallMin = [Infinity, Infinity, Infinity];
  const overallMax = [-Infinity, -Infinity, -Infinity];

  rootGroup.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry) return;

    const geom = obj.geometry.clone();
    // Bake world transform directly into vertices so node hierarchy stays flat & reliable
    geom.applyMatrix4(obj.matrixWorld);

    if (!geom.attributes.normal) {
      geom.computeVertexNormals();
    }

    const posAttr = geom.attributes.position;
    const nrmAttr = geom.attributes.normal;
    if (!posAttr || posAttr.count === 0) return;

    const count = posAttr.count;
    const posArray = new Float32Array(count * 3);
    const nrmArray = new Float32Array(count * 3);
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];

    for (let i = 0; i < count; i++) {
      _pos.fromBufferAttribute(posAttr, i);
      posArray[i * 3] = _pos.x;
      posArray[i * 3 + 1] = _pos.y;
      posArray[i * 3 + 2] = _pos.z;
      if (_pos.x < min[0]) min[0] = _pos.x;
      if (_pos.y < min[1]) min[1] = _pos.y;
      if (_pos.z < min[2]) min[2] = _pos.z;
      if (_pos.x > max[0]) max[0] = _pos.x;
      if (_pos.y > max[1]) max[1] = _pos.y;
      if (_pos.z > max[2]) max[2] = _pos.z;

      if (_pos.x < overallMin[0]) overallMin[0] = _pos.x;
      if (_pos.y < overallMin[1]) overallMin[1] = _pos.y;
      if (_pos.z < overallMin[2]) overallMin[2] = _pos.z;
      if (_pos.x > overallMax[0]) overallMax[0] = _pos.x;
      if (_pos.y > overallMax[1]) overallMax[1] = _pos.y;
      if (_pos.z > overallMax[2]) overallMax[2] = _pos.z;

      _nrm.fromBufferAttribute(nrmAttr, i).normalize();
      nrmArray[i * 3] = _nrm.x;
      nrmArray[i * 3 + 1] = _nrm.y;
      nrmArray[i * 3 + 2] = _nrm.z;
    }

    // Silence unused _nrmMat check if linter reads
    void _nrmMat;

    const posBv = appendBufferView(posArray, 34962); // ARRAY_BUFFER
    const posAcc = accessors.length;
    accessors.push({
      bufferView: posBv,
      componentType: 5126, // FLOAT
      count,
      type: 'VEC3',
      min,
      max,
    });

    const nrmBv = appendBufferView(nrmArray, 34962);
    const nrmAcc = accessors.length;
    accessors.push({
      bufferView: nrmBv,
      componentType: 5126,
      count,
      type: 'VEC3',
    });

    const attributes = {
      POSITION: posAcc,
      NORMAL: nrmAcc,
    };

    if (geom.attributes.color) {
      const colAttr = geom.attributes.color;
      const colArray = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        colArray[i * 3] = colAttr.getX(i);
        colArray[i * 3 + 1] = colAttr.getY(i);
        colArray[i * 3 + 2] = colAttr.getZ(i);
      }
      const colBv = appendBufferView(colArray, 34962);
      const colAcc = accessors.length;
      accessors.push({
        bufferView: colBv,
        componentType: 5126,
        count,
        type: 'VEC3',
      });
      attributes.COLOR_0 = colAcc;
    }

    let indicesAcc;
    let triCount = 0;
    if (geom.index) {
      const srcIdx = geom.index.array;
      const useUint32 = count > 65535;
      const idxArray = useUint32 ? new Uint32Array(srcIdx) : new Uint16Array(srcIdx);
      const idxBv = appendBufferView(idxArray, 34963); // ELEMENT_ARRAY_BUFFER
      indicesAcc = accessors.length;
      accessors.push({
        bufferView: idxBv,
        componentType: useUint32 ? 5125 : 5123, // UNSIGNED_INT / UNSIGNED_SHORT
        count: idxArray.length,
        type: 'SCALAR',
      });
      triCount = idxArray.length / 3;
    } else {
      triCount = count / 3;
    }

    const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
    const matIdx = getOrAddMaterial(mat);

    const primitive = {
      attributes,
      material: matIdx,
      mode: 4, // TRIANGLES
    };
    if (indicesAcc !== undefined) primitive.indices = indicesAcc;

    const meshIdx = meshes.length;
    meshes.push({
      name: obj.name || `Mesh_${meshIdx}`,
      primitives: [primitive],
    });

    nodes.push({
      name: obj.name || `Node_${meshIdx}`,
      mesh: meshIdx,
    });

    totalVertices += count;
    totalTriangles += Math.round(triCount);
    geom.dispose();
  });

  if (meshes.length === 0) {
    throw new Error(`No mesh geometry found when exporting ${outFilePath}`);
  }

  const gltf = {
    asset: {
      version: '2.0',
      generator: 'Syrian Civilizations Virtual Museum Educational 3D Builder',
      copyright: meta.copyright || 'Educational 3D reconstruction (procedural geometry)',
    },
    scene: 0,
    scenes: [
      {
        name: meta.name || 'MuseumEducationalModel',
        nodes: nodes.map((_, i) => i),
      },
    ],
    nodes,
    meshes,
    materials,
    accessors,
    bufferViews,
    buffers: [
      {
        byteLength,
      },
    ],
  };

  let jsonBuf = Buffer.from(JSON.stringify(gltf), 'utf8');
  const jsonRem = jsonBuf.length % 4;
  if (jsonRem !== 0) {
    jsonBuf = Buffer.concat([jsonBuf, Buffer.alloc(4 - jsonRem, 0x20)]); // space-padded JSON
  }
  const binBuf = Buffer.concat(chunks);

  const totalLength = 12 + 8 + jsonBuf.length + 8 + binBuf.length;
  const header = Buffer.alloc(12);
  header.writeUInt32LE(0x46546c67, 0); // 'glTF'
  header.writeUInt32LE(2, 4); // version 2
  header.writeUInt32LE(totalLength, 8);

  const jsonChunkHeader = Buffer.alloc(8);
  jsonChunkHeader.writeUInt32LE(jsonBuf.length, 0);
  jsonChunkHeader.writeUInt32LE(0x4e4f534a, 4); // 'JSON'

  const binChunkHeader = Buffer.alloc(8);
  binChunkHeader.writeUInt32LE(binBuf.length, 0);
  binChunkHeader.writeUInt32LE(0x004e4942, 4); // 'BIN\0'

  const glb = Buffer.concat([header, jsonChunkHeader, jsonBuf, binChunkHeader, binBuf]);
  fs.mkdirSync(path.dirname(outFilePath), { recursive: true });
  fs.writeFileSync(outFilePath, glb);

  return {
    file: outFilePath,
    bytes: glb.length,
    meshes: meshes.length,
    materials: materials.length,
    vertices: totalVertices,
    triangles: totalTriangles,
    size: [
      +(overallMax[0] - overallMin[0]).toFixed(3),
      +(overallMax[1] - overallMin[1]).toFixed(3),
      +(overallMax[2] - overallMin[2]).toFixed(3),
    ],
  };
}
