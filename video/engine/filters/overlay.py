from typing import Tuple


def build_watermark_filter(
    video_tag: str,
    watermark_tag: str,
    position: str = "top_right",
    padding: int = 30,
    scale_width: int = 160,
    opacity: float = 0.85,
    output_tag: str = "v_wm_out"
) -> Tuple[str, str]:
    """
    Build watermark overlay filter with custom scaling, opacity, and positioning.
    """
    positions = {
        "top_right": f"main_w-overlay_w-{padding}:{padding}",
        "top_left": f"{padding}:{padding}",
        "bottom_right": f"main_w-overlay_w-{padding}:main_h-overlay_h-{padding}",
        "bottom_left": f"{padding}:main_h-overlay_h-{padding}",
        "center": "(main_w-overlay_w)/2:(main_h-overlay_h)/2"
    }
    pos_str = positions.get(position, positions["top_right"])

    filter_str = (
        f"[{watermark_tag}]scale={scale_width}:-1,format=rgba,"
        f"colorchannelmixer=aa={opacity}[wm_scaled];"
        f"[{video_tag}][wm_scaled]overlay={pos_str}[{output_tag}]"
    )
    return filter_str, output_tag
