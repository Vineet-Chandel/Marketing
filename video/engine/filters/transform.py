from typing import Tuple


def build_aspect_filter(
    input_tag: str,
    target_width: int,
    target_height: int,
    mode: str = "blur_pad",
    output_tag: str = "v_out"
) -> Tuple[str, str]:
    """
    Build FFmpeg complex filter string to format video into target dimensions.
    
    Modes:
      - 'blur_pad': Fits video inside frame, fills top/bottom or sides with blurred zoomed background
      - 'center_crop': Scales to cover frame and crops center
      - 'fit_black_bars': Scales to fit frame and pads remaining area with black
    """
    w = target_width
    h = target_height

    if mode == "blur_pad":
        # Split video: one for background (scaled & blurred), one for sharp foreground
        filter_str = (
            f"[{input_tag}]split=2[bg_raw][fg_raw];"
            f"[bg_raw]scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},boxblur=25:5[bg];"
            f"[fg_raw]scale={w}:{h}:force_original_aspect_ratio=decrease[fg];"
            f"[bg][fg]overlay=(W-w)/2:(H-h)/2[{output_tag}]"
        )
    elif mode == "center_crop":
        filter_str = (
            f"[{input_tag}]scale={w}:{h}:force_original_aspect_ratio=increase,"
            f"crop={w}:{h}:(in_w-{w})/2:(in_h-{h})/2[{output_tag}]"
        )
    elif mode == "fit_black_bars":
        filter_str = (
            f"[{input_tag}]scale={w}:{h}:force_original_aspect_ratio=decrease,"
            f"pad={w}:{h}:({w}-iw)/2:({h}-ih)/2:black[{output_tag}]"
        )
    else:
        # Direct scale
        filter_str = f"[{input_tag}]scale={w}:{h}[{output_tag}]"

    return filter_str, output_tag
