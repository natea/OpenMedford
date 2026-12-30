"""Blender step of medford/walk/avatars/build.py: one Rocketbox avatar (FBX and its colour textures) to a GLB.

  blender -b --factory-startup --python convert_blender.py -- <avatar.fbx> <textures dir> <out.glb>

Keeps the whole rig (body, fingers and face bones) and the one mesh with its materials (body, head, the hair
and lash cards, and a helmet or glasses where the avatar has them). Only the colour textures are used, scaled down. Nothing is posed, simplified or
repainted here; build.py compresses the result.
"""
import difflib
import os
import re
import sys

import bpy

SIZES = {"body": 1024, "head": 512, "opacity": 512}  # texture edge in pixels, from 2048; a prop is sized as a head


def main(fbx, textures, out):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.fbx(filepath=fbx)
    for action in list(bpy.data.actions):
        bpy.data.actions.remove(action)
    rigs = [o for o in bpy.data.objects if o.type == "ARMATURE"]
    meshes = [o for o in bpy.data.objects if o.type == "MESH"]
    if len(rigs) != 1 or len(meshes) != 1:
        raise SystemExit(f"expected one rig and one mesh, found {len(rigs)} and {len(meshes)}")
    rig, mesh = rigs[0], meshes[0]
    for o in list(bpy.data.objects):
        if o not in (rig, mesh):
            bpy.data.objects.remove(o)
    rig.animation_data_clear()
    # A few avatars were rigged as "Bip02": one set of joint names for the whole cast (the skin weights follow).
    for bone in rig.data.bones:
        bone.name = re.sub(r"^Bip\d+", "Bip01", bone.name)
    rig.name = rig.data.name = "Bip01"
    # The FBX is in centimetres, turned a quarter and lifted to the hips: make the rig and mesh plain metres
    # standing on the origin, so the GLB has no scale or turn above the bones.
    for o in (rig, mesh):
        o.select_set(True)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    for layer in list(mesh.data.color_attributes):
        mesh.data.color_attributes.remove(layer)
    files = {f.lower(): f for f in os.listdir(textures)}
    for slot in mesh.material_slots:
        old = slot.material
        # "f001_body" is drawn with f001_body_color.tga, and a helmet or other prop the same way. A set of
        # cut-out cards has "opacity" in its texture's name: "f001_opacity" (hair, lashes), or "f015_glasses"
        # with f015_glasses_opacity_color.tga.
        low = old.name.lower()
        name = files.get(low + "_color.tga") or files.get(low + "_opacity_color.tga")
        if not name:
            # A variant ("sm024_body_color_acu.tga"), one texture for the whole figure ("f204_color.tga"), or a
            # material named a little differently from its texture ("f110_A_head", "m172_equpiment"): the
            # colour texture whose name is closest.
            keys = {re.sub(r"_color.*$", "", f): f for f in sorted(files, reverse=True) if "_color" in f and f.endswith(".tga")}
            close = difflib.get_close_matches(low, list(keys), 1, 0.75)
            name = files[keys[close[0]]] if close else files[next(iter(keys.values()))] if len(keys) == 1 else None
        if not name:
            raise SystemExit(f"no colour texture for {old.name} in {textures}")
        kind = "opacity" if "_opacity_" in name.lower() else "body" if low.endswith("_body") or "_" not in low else "head"
        image = bpy.data.images.load(os.path.join(textures, name))
        image.scale(SIZES[kind], SIZES[kind])
        label = low.split("_", 1)[1] if "_" in low else "body"
        image.name = label
        mat = bpy.data.materials.new(label)
        mat.use_nodes = True
        nodes, links = mat.node_tree.nodes, mat.node_tree.links
        bsdf = next(n for n in nodes if n.type == "BSDF_PRINCIPLED")
        tex = nodes.new("ShaderNodeTexImage")
        tex.image = image
        links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
        bsdf.inputs["Roughness"].default_value = 0.85
        bsdf.inputs["Metallic"].default_value = 0.0
        if kind == "opacity":
            # Hair and lash cards: cut out at half opacity (glTF alphaMode MASK), seen from both sides.
            cut = nodes.new("ShaderNodeMath")
            cut.operation = "ROUND"
            links.new(tex.outputs["Alpha"], cut.inputs[0])
            links.new(cut.outputs[0], bsdf.inputs["Alpha"])
            mat.use_backface_culling = False
        else:
            mat.use_backface_culling = True
        slot.material = mat
    for m in list(bpy.data.materials):
        if not m.users:
            bpy.data.materials.remove(m)
    mesh.name = "Avatar"
    bpy.ops.export_scene.gltf(
        filepath=out, export_format="GLB", export_yup=True, export_apply=False, export_animations=False,
        export_skins=True, export_all_influences=False, export_morph=False, export_tangents=False,
        export_image_format="WEBP", export_image_quality=82, export_cameras=False, export_lights=False,
        export_extras=False, export_materials="EXPORT")


if __name__ == "__main__":
    main(*sys.argv[sys.argv.index("--") + 1:])
