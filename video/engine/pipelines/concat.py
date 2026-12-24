import tempfile
from pathlib import Path
from typing import List, Optional, Callable
from engine.core.probe import probe_media
from engine.core.ffmpeg_runner import run_ffmpeg, check_encoders


def merge_clips(
    clip_paths: List[Path],
    output_path: Path,
    target_width: int = 1920,
    target_height: int = 1080,
    target_fps: int = 30,
    use_hardware_accel: bool = True,
    progress_callback: Optional[Callable[[float, str], None]] = None
) -> Path:
    """
    Merge multiple raw video clips in sequence into a single video.
    Conforms all clips to matching resolution, aspect ratio, frame rate, and sample rate.
    """
    if not clip_paths:
        raise ValueError("No input clips provided for merging.")

    output_path = Path(output_path).resolve()
    output_path.parent.mkdir(parents=True, exist_ok=True)

    # Calculate total duration
    total_duration = 0.0
    for p in clip_paths:
        try:
            info = probe_media(p)
            total_duration += info.duration
        except Exception:
            pass

    cmd = []
    filter_chains = []
    v_inputs = []
    a_inputs = []

    for i, p in enumerate(clip_paths):
        abs_p = str(Path(p).resolve())
        cmd.extend(["-i", abs_p])
        
        # Scale and pad each clip so all match target dimensions
        filter_chains.append(
            f"[{i}:v]scale={target_width}:{target_height}:force_original_aspect_ratio=decrease,"
            f"pad={target_width}:{target_height}:({target_width}-iw)/2:({target_height}-ih)/2:black,"
            f"fps={target_fps},setsar=1[v{i}]"
        )
        v_inputs.append(f"[v{i}]")
        
        # Audio normalization: ensure 48000Hz stereo
        filter_chains.append(f"[{i}:a]aformat=sample_rates=48000:channel_layouts=stereo[a{i}]")
        a_inputs.append(f"[a{i}]")

    interleaved_inputs = []
    for i in range(len(clip_paths)):
        interleaved_inputs.append(f"[v{i}][a{i}]")

    # Concat filter: requires [v0][a0][v1][a1]... order
    n = len(clip_paths)
    filter_chains.append(f"{''.join(interleaved_inputs)}concat=n={n}:v=1:a=1[v_out][a_out]")

    cmd.extend(["-filter_complex", ";".join(filter_chains)])
    cmd.extend(["-map", "[v_out]", "-map", "[a_out]"])

    encoders = check_encoders()
    if use_hardware_accel and encoders.get("videotoolbox_h264"):
        cmd.extend(["-c:v", "h264_videotoolbox", "-b:v", "10M"])
    else:
        cmd.extend(["-c:v", "libx264", "-preset", "fast", "-crf", "19"])

    cmd.extend([
        "-c:a", "aac",
        "-b:a", "256k",
        "-pix_fmt", "yuv420p",
        "-movflags", "+faststart",
        str(output_path)
    ])

    run_ffmpeg(cmd, total_duration=total_duration, progress_callback=progress_callback, output_path=output_path)
    return output_path
