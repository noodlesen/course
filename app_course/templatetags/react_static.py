# courses/templatetags/react_static.py
from django import template
from django.templatetags.static import static
from ..react_manifest import load_manifest
from django.utils.safestring import mark_safe


from django import template
from django.templatetags.static import static
from django.utils.safestring import mark_safe
from ..react_manifest import load_manifest

# register = template.Library()

# @register.simple_tag
# def react_asset(entry="src/main.jsx"):
#     manifest = load_manifest()

#     info = manifest.get(entry)
#     if not info:
#         return ""

#     tags = []

#     for css_file in info.get("css", []):
#         tags.append(
#             f'<link rel="stylesheet" href="{static(f"react/{css_file}")}">'
#         )

#     js_file = info["file"]
#     tags.append(
#         f'<script type="module" src="{static(f"react/{js_file}")}"></script>'
#     )

#     return mark_safe("\n".join(tags))


from django.utils.safestring import mark_safe

register = template.Library() 

@register.simple_tag
def react_asset(entry_name='src/main.jsx'):
    manifest = load_manifest()
    info = manifest.get(entry_name)
    if not info:
        return ""
    tags = []
    for css_file in info.get("css", []):
        tags.append(f'<link rel="stylesheet" href="{static(f"react/{css_file}")}">')
    js_file = info['file']
    tags.append(f'<script type="module" src="{static(f"react/{js_file}")}"></script>')
    return mark_safe("\n".join(tags))
