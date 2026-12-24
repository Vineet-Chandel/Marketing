from typing import Tuple


def build_audio_mix_filter(
    video_audio_tag: str,
    bgm_audio_tag: str,
    video_volume: float = 1.0,
    bgm_volume: float = 0.18,
    fade_out_duration: float = 2.0,
    total_duration: float = 0.0,
    output_tag: str = "a_out"
) -> Tuple[str, str]:
    """
    Build audio mix filter combining original video audio and background music.
    Loops BGM if needed and applies smooth volume balance and fade-out.
    """
    fade_start = max(0.0, total_duration - fade_out_duration) if total_duration > 0 else 0.0

    filter_str = (
        f"[{video_audio_tag}]volume={video_volume}[v_aud];"
        f"[{bgm_audio_tag}]aloop=loop=-1:size=2e+09,volume={bgm_volume},"
        f"afade=t=out:st={fade_start:.2f}:d={fade_out_duration}[bgm_aud];"
        f"[v_aud][bgm_aud]amix=inputs=2:duration=first:dropout_transition=2[{output_tag}]"
    )
    return filter_str, output_tag


def build_bgm_only_filter(
    bgm_audio_tag: str,
    bgm_volume: float = 1.0,
    fade_out_duration: float = 2.0,
    total_duration: float = 0.0,
    output_tag: str = "a_out"
) -> Tuple[str, str]:
    """
    Build filter for video with no original audio, using background music.
    """
    fade_start = max(0.0, total_duration - fade_out_duration) if total_duration > 0 else 0.0
    filter_str = (
        f"[{bgm_audio_tag}]aloop=loop=-1:size=2e+09,volume={bgm_volume},"
        f"afade=t=out:st={fade_start:.2f}:d={fade_out_duration}[{output_tag}]"
    )
    return filter_str, output_tag
