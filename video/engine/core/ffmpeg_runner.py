import re
import subprocess
import sys
from pathlib import Path
from typing import List, Optional, Callable


def check_encoders() -> dict:
    """Check available hardware and software encoders."""
    cmd = ["ffmpeg", "-encoders"]
    try:
        res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, check=True)
        text = res.stdout
        return {
            "videotoolbox_h264": "h264_videotoolbox" in text,
            "videotoolbox_hevc": "hevc_videotoolbox" in text,
            "libx264": "libx264" in text,
            "libx265": "libx265" in text,
        }
    except Exception:
        return {
            "videotoolbox_h264": False,
            "videotoolbox_hevc": False,
            "libx264": True,
            "libx265": False,
        }


def run_ffmpeg(
    cmd_args: List[str],
    total_duration: Optional[float] = None,
    progress_callback: Optional[Callable[[float, str], None]] = None,
    output_path: Optional[Path] = None,
    overwrite: bool = True
) -> bool:
    """
    Run an FFmpeg command with progress parsing and error handling.
    """
    full_cmd = ["ffmpeg", "-hide_banner"]
    if overwrite:
        full_cmd.append("-y")
    else:
        full_cmd.append("-n")

    full_cmd.extend(cmd_args)

    # Time regex: time=00:01:23.45
    time_regex = re.compile(r"time=(\d+):(\d+):(\d+\.?\d*)")
    speed_regex = re.compile(r"speed=\s*([\d\.]+)x")

    process = subprocess.Popen(
        full_cmd,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        universal_newlines=True
    )

    stderr_lines = []

    # Read stderr line-by-line
    while True:
        line = process.stderr.readline()
        if not line and process.poll() is not None:
            break
        if line:
            stderr_lines.append(line)
            # Parse progress
            time_match = time_regex.search(line)
            speed_match = speed_regex.search(line)
            speed_str = speed_match.group(1) + "x" if speed_match else "1.0x"

            if time_match and total_duration and total_duration > 0:
                hours = float(time_match.group(1))
                minutes = float(time_match.group(2))
                seconds = float(time_match.group(3))
                current_time = hours * 3600 + minutes * 60 + seconds
                progress = min(1.0, current_time / total_duration)

                if progress_callback:
                    progress_callback(progress, speed_str)

    retcode = process.wait()
    if retcode != 0:
        err_msg = "".join(stderr_lines[-25:])
        # Check if videotoolbox failed and retry with libx264 if needed
        if "h264_videotoolbox" in " ".join(cmd_args):
            sys.stderr.write("\n[Warning] Hardware encoder failed, falling back to libx264 software encoder...\n")
            fallback_args = [
                arg.replace("h264_videotoolbox", "libx264") for arg in cmd_args
            ]
            return run_ffmpeg(
                fallback_args,
                total_duration=total_duration,
                progress_callback=progress_callback,
                output_path=output_path,
                overwrite=overwrite
            )
        raise RuntimeError(f"FFmpeg execution failed (code {retcode}):\n{err_msg}")

    return True
