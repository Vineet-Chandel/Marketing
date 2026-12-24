from pathlib import Path
from typing import Optional, Callable
from engine.core.probe import probe_media
from engine.core.ffmpeg_runner import run_ffmpeg, check_encoders
from engine.filters.transform import build_aspect_filter
from engine.filters.audio import build_audio_mix_filter, build_bgm_only_filter
from engine.filters.overlay import build_watermark_filter


def render_shorts(
    input_path: Path,
    output_path: Path,
    mode: str = "blur_pad",
    bgm_path: Optional[Path] = None,
    bgm_volume: float = 0.18,
    voice_volume: float = 1.0,
    watermark_path: Optional[Path] = None,
    watermark_position: str = "top_right",
    watermark_opacity: float = 0.85,
    watermark_scale: int = 160,
    target_fps: int = 30,
    bitrate: str = "6M",
    use_hardware_accel: bool = True,
    progress_callback: Optional[Callable[[float, str], None]] = None
) -> Path:
    """
    Transform raw footage into a vertical (1080x1920) 9:16 Short/Reel/TikTok.
    Supports stylish blurred background padding, center-cropping, background music mixing,
    and watermark branding.
    """
    input_path = Path(input_path).resolve()
    output_path = Path(output_path).resolve()
    output_path.parent.mkdir(parents=True, exist_ok=True)

    info = probe_media(input_path)
    total_duration = info.duration

    cmd = ["-i", str(input_path)]
    input_count = 1

    # Check for BGM input
    bgm_idx = None
    if bgm_path and Path(bgm_path).exists():
        cmd.extend(["-i", str(Path(bgm_path).resolve())])
        bgm_idx = input_count
        input_count += 1

    # Check for watermark input
    wm_idx = None
    if watermark_path and Path(watermark_path).exists():
        cmd.extend(["-i", str(Path(watermark_path).resolve())])
        wm_idx = input_count
        input_count += 1

    # Build filter complex
    filter_chains = []

    # 1. Video scaling / aspect ratio filter
    aspect_f, v_tag = build_aspect_filter(
        input_tag="0:v",
        target_width=1080,
        target_height=1920,
        mode=mode,
        output_tag="v_aspect"
    )
    filter_chains.append(aspect_f)

    # 2. Watermark overlay (if requested)
    if wm_idx is not None:
        wm_f, v_tag = build_watermark_filter(
            video_tag=v_tag,
            watermark_tag=f"{wm_idx}:v",
            position=watermark_position,
            scale_width=watermark_scale,
            opacity=watermark_opacity,
            output_tag="v_wm"
        )
        filter_chains.append(wm_f)

    # 3. Audio handling
    final_a_tag = None
    if bgm_idx is not None:
        if info.has_audio:
            mix_f, final_a_tag = build_audio_mix_filter(
                video_audio_tag="0:a",
                bgm_audio_tag=f"{bgm_idx}:a",
                video_volume=voice_volume,
                bgm_volume=bgm_volume,
                fade_out_duration=2.0,
                total_duration=total_duration,
                output_tag="a_mixed"
            )
            filter_chains.append(mix_f)
        else:
            bgm_f, final_a_tag = build_bgm_only_filter(
                bgm_audio_tag=f"{bgm_idx}:a",
                bgm_volume=bgm_volume,
                fade_out_duration=2.0,
                total_duration=total_duration,
                output_tag="a_bgm"
            )
            filter_chains.append(bgm_f)

    # Combine filter complex
    cmd.extend(["-filter_complex", ";".join(filter_chains)])

    # Map video
    cmd.extend(["-map", f"[{v_tag}]"])

    # Map audio
    if final_a_tag:
        cmd.extend(["-map", f"[{final_a_tag}]"])
    elif info.has_audio:
        cmd.extend(["-map", "0:a"])

    # Encoders
    encoders = check_encoders()
    if use_hardware_accel and encoders.get("videotoolbox_h264"):
        cmd.extend(["-c:v", "h264_videotoolbox", "-b:v", bitrate])
    else:
        cmd.extend(["-c:v", "libx264", "-preset", "fast", "-crf", "20"])

    cmd.extend([
        "-r", str(target_fps),
        "-c:a", "aac",
        "-b:a", "192k",
        "-ar", "48000",
        "-pix_fmt", "yuv420p",
        "-movflags", "+faststart",
        str(output_path)
    ])

    run_ffmpeg(cmd, total_duration=total_duration, progress_callback=progress_callback, output_path=output_path)
    return output_path
