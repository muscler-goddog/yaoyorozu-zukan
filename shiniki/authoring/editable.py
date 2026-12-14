"""Run from shiniki with blender -b --factory-startup --python authoring/editable.py."""
from pathlib import Path
import bpy

root = Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0
bpy.context.scene.unit_settings.system = 'METRIC'
bpy.ops.import_scene.gltf(filepath=str(root / 'assets/gongenzukuri.glb'), merge_vertices=False)
for key in ('Shinkyo_Surface', 'Haiden_Hikido_1', 'Taiko', 'Shide_0.36'):
    assert key in bpy.data.objects, key
for image in bpy.data.images:
    if not image.packed_file and image.source == 'FILE':
        image.pack()
bpy.ops.wm.save_as_mainfile(filepath=str(root / 'authoring/gongenzukuri.blend'), compress=True)
