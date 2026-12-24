from pathlib import Path
from typing import Optional, Callable
from engine.core.probe import probe_media
from engine.core.ffmpeg_runner import run_ffmpeg, check_encoders


def trim_clip(
    input_path: Path,
    output_path: Path,
    start_time: str,  # e.g., "00:00:10" or "10"
    end_time: Optional[str] = None,  # e.g., "00:00:45"
    duration: Optional[float] = None,
    fast_copy: bool = False,
    progress_callback: Optional[Callable[[float, str], None]] = None
) -> Path:
    """
    Trim a video clip from start_time to end_time/duration.
    If fast_copy is True, uses stream copy (-c copy) without re-encoding (instant).
    """
    input_path = Path(input_path).resolve()
    output_path = Path(output_path).resolve()
    output_path.parent.mkdir(parents=True, exist_ok=True)

    info = probe_media(input_path)

    cmd = ["-ss", str(start_time)]
    if end_time:
        cmd.extend(["-to", str(end_time)])
    elif duration:
        cmd.extend(["-t", str(duration)])

    cmd.extend(["-i", str(input_path)])

    if fast_copy:
        cmd.extend(["-c", "copy", "-movflags", "+faststart", str(output_path)])
    else:
        encoders = check_encoders()
        if encoders.get("videotoolbox_h264"):
            cmd.extend(["-c:v", "h264_videotoolbox", "-b:v", "12M"])
        else:
            cmd.extend(["-c:v", "libx264", "-preset", "fast", "-crf", "18"])
        cmd.extend([
            "-c:a", "aac",
            "-b:a", "256k",
            "-pix_fmt", "yuv420p",
            "-movflags", "+faststart",
            str(output_path)
        ])

    run_ffmpeg(cmd, total_duration=info.duration, progress_callback=progress_callback, output_path=output_path)
    return output_path
