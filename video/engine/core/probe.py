import json
import subprocess
from dataclasses import dataclass
from pathlib import Path
from typing import Optional, Dict, Any


@dataclass
class MediaInfo:
    filepath: Path
    duration: float
    width: Optional[int] = None
    height: Optional[int] = None
    fps: Optional[float] = None
    video_codec: Optional[str] = None
    audio_codec: Optional[str] = None
    bitrate: Optional[int] = None
    has_video: bool = False
    has_audio: bool = False
    raw_data: Optional[Dict[str, Any]] = None

    @property
    def aspect_ratio(self) -> Optional[float]:
        if self.width and self.height and self.height > 0:
            return round(self.width / self.height, 3)
        return None

    @property
    def is_vertical(self) -> bool:
        if self.width and self.height:
            return self.height > self.width
        return False

    @property
    def is_landscape(self) -> bool:
        if self.width and self.height:
            return self.width > self.height
        return False

    @property
    def formatted_duration(self) -> str:
        mins = int(self.duration // 60)
        secs = int(self.duration % 60)
        millis = int((self.duration - int(self.duration)) * 1000)
        return f"{mins:02d}:{secs:02d}.{millis:03d}"


def probe_media(filepath: str | Path) -> MediaInfo:
    """Extract metadata using ffprobe."""
    path = Path(filepath).resolve()
    if not path.exists():
        raise FileNotFoundError(f"Media file does not exist: {path}")

    cmd = [
        "ffprobe",
        "-v", "quiet",
        "-print_format", "json",
        "-show_format",
        "-show_streams",
        str(path)
    ]

    try:
        res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, check=True)
        data = json.loads(res.stdout)
    except subprocess.CalledProcessError as e:
        raise RuntimeError(f"ffprobe failed for {path}: {e.stderr}")
    except json.JSONDecodeError as e:
        raise RuntimeError(f"Failed to parse ffprobe output for {path}: {e}")

    format_info = data.get("format", {})
    streams = data.get("streams", [])

    duration = float(format_info.get("duration", 0.0))
    bitrate = int(format_info.get("bit_rate", 0)) if format_info.get("bit_rate") else None

    width, height, fps, video_codec = None, None, None, None
    audio_codec = None
    has_video = False
    has_audio = False

    for stream in streams:
        codec_type = stream.get("codec_type")
        if codec_type == "video" and not has_video:
            has_video = True
            width = int(stream.get("width", 0)) if stream.get("width") else None
            height = int(stream.get("height", 0)) if stream.get("height") else None
            video_codec = stream.get("codec_name")
            
            # Parse frame rate (e.g., "30/1" or "29.97")
            r_frame_rate = stream.get("r_frame_rate", "")
            if "/" in r_frame_rate:
                num, den = r_frame_rate.split("/")
                if float(den) > 0:
                    fps = round(float(num) / float(den), 2)
            elif r_frame_rate:
                try:
                    fps = round(float(r_frame_rate), 2)
                except ValueError:
                    fps = None
                    
            if duration == 0.0 and stream.get("duration"):
                try:
                    duration = float(stream.get("duration"))
                except ValueError:
                    pass

        elif codec_type == "audio" and not has_audio:
            has_audio = True
            audio_codec = stream.get("codec_name")

    return MediaInfo(
        filepath=path,
        duration=duration,
        width=width,
        height=height,
        fps=fps,
        video_codec=video_codec,
        audio_codec=audio_codec,
        bitrate=bitrate,
        has_video=has_video,
        has_audio=has_audio,
        raw_data=data
    )
