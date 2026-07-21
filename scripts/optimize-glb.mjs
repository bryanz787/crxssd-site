import { NodeIO } from '@gltf-transform/core'
import { prune, dedup } from '@gltf-transform/functions'
import { mkdir } from 'node:fs/promises'

const SRC = 'public/models/base_basic_pbr.glb'
const OUT_DIR = 'public/models'
const STRIPPED = `${OUT_DIR}/_stripped.glb`

const io = new NodeIO()
const doc = await io.read(SRC)

// We drive chrome from a custom material at runtime, so all baked textures
// and materials are dead weight. Detach them, then prune unreferenced data.
for (const mat of doc.getRoot().listMaterials()) {
  for (const mesh of doc.getRoot().listMeshes())
    for (const prim of mesh.listPrimitives())
      if (prim.getMaterial() === mat) prim.setMaterial(null)
  mat.dispose()
}
for (const tex of doc.getRoot().listTextures()) tex.dispose()

await doc.transform(prune(), dedup())
await mkdir(OUT_DIR, { recursive: true })
await io.write(STRIPPED, doc)
console.log('stripped ->', STRIPPED)
