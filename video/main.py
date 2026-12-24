#!/usr/bin/env python3
import sys
import argparse
from pathlib import Path
from datetime import datetime
import yaml

# Add current workspace to path
WORKSPACE_ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(WORKSPACE_ROOT))

from engine.core.probe import probe_media
from engine.core.ffmpeg_runner import check_encoders
from engine.pipelines.shorts import render_shorts
from engine.pipelines.landscape import render_landscape
from engine.pipelines.concat import merge_clips
from engine.pipelines.trim import trim_clip

try:
    from rich.console import Console
    from rich.table import Table
    from rich.panel import Panel
    from rich.progress import Progress, BarColumn, TextColumn, TimeRemainingColumn
    from rich.prompt import Prompt, Confirm
    console = Console()
    HAS_RICH = True
except ImportError:
    HAS_RICH = False
    console = None


def load_config() -> dict:
    config_file = WORKSPACE_ROOT / "config.yaml"
    if config_file.exists():
        with open(config_file, "r") as f:
            return yaml.safe_load(f)
    return {}


def get_dir(name: str) -> Path:
    cfg = load_config()
    dirs = cfg.get("directories", {})
    default_names = {
        "raw": "raw_photages",
        "references": "refrences",
        "exported": "exported"
    }
    dir_name = dirs.get(name, default_names.get(name, name))
    p = WORKSPACE_ROOT / dir_name
    p.mkdir(parents=True, exist_ok=True)
    return p


def list_files(dir_path: Path, extensions=(".mp4", ".mov", ".mkv", ".avi", ".webm", ".mp3", ".wav", ".png", ".jpg")):
    if not dir_path.exists():
        return []
    return sorted([f for f in dir_path.iterdir() if f.is_file() and f.suffix.lower() in extensions])


def create_progress_bar(desc: str):
    if HAS_RICH:
        progress = Progress(
            TextColumn("[bold cyan]{task.description}"),
            BarColumn(bar_width=40),
            TextColumn("[progress.percentage]{task.percentage:>3.0f}%"),
            TextColumn("• Speed: {task.fields[speed]}"),
            TimeRemainingColumn()
        )
        task_id = progress.add_task(desc, total=100, speed="--")
        progress.start()

        def update(pct: float, speed: str):
            progress.update(task_id, completed=pct * 100, speed=speed)

        def stop():
            progress.stop()

        return update, stop
    else:
        def update(pct: float, speed: str):
            bar = "#" * int(pct * 30)
            sys.stdout.write(f"\r{desc}: [{bar:<30}] {pct*100:.1f}% ({speed})")
            sys.stdout.flush()

        def stop():
            sys.stdout.write("\n")
            sys.stdout.flush()

        return update, stop


def cmd_status(args):
    raw_dir = get_dir("raw")
    ref_dir = get_dir("references")
    exp_dir = get_dir("exported")

    raw_files = list_files(raw_dir)
    ref_files = list_files(ref_dir)
    exp_files = list_files(exp_dir)
    encoders = check_encoders()

    if HAS_RICH:
        console.print(Panel.fit("[bold green]Video Engine Status[/bold green]", border_style="cyan"))
        
        table = Table(title="Workspace Directories")
        table.add_column("Directory", style="cyan")
        table.add_column("Path", style="dim")
        table.add_column("Files Found", style="magenta")

        table.add_row("Raw Footage", str(raw_dir.relative_to(WORKSPACE_ROOT)), f"{len(raw_files)} files")
        table.add_row("References / Assets", str(ref_dir.relative_to(WORKSPACE_ROOT)), f"{len(ref_files)} files")
        table.add_row("Exported Videos", str(exp_dir.relative_to(WORKSPACE_ROOT)), f"{len(exp_files)} files")
        console.print(table)

        accel_text = "[green]Enabled (VideoToolbox)[/green]" if encoders.get("videotoolbox_h264") else "[yellow]Software (libx264)[/yellow]"
        console.print(f"\n[bold]Hardware Acceleration:[/bold] {accel_text}")
    else:
        print("=== Video Engine Status ===")
        print(f"Raw Footage: {raw_dir} ({len(raw_files)} files)")
        print(f"References: {ref_dir} ({len(ref_files)} files)")
        print(f"Exported: {exp_dir} ({len(exp_files)} files)")
        print(f"Encoders: {encoders}")


def cmd_probe(args):
    filepath = Path(args.file).resolve()
    info = probe_media(filepath)
    if HAS_RICH:
        table = Table(title=f"Media Probe: {filepath.name}")
        table.add_column("Property", style="cyan")
        table.add_column("Value", style="green")

        table.add_row("Duration", f"{info.formatted_duration} ({info.duration:.2f}s)")
        table.add_row("Resolution", f"{info.width}x{info.height}" if info.width else "N/A")
        table.add_row("Aspect Ratio", f"{info.aspect_ratio}" if info.aspect_ratio else "N/A")
        table.add_row("Orientation", "Vertical (9:16)" if info.is_vertical else ("Landscape (16:9)" if info.is_landscape else "Square/Other"))
        table.add_row("FPS", f"{info.fps}" if info.fps else "N/A")
        table.add_row("Video Codec", info.video_codec or "None")
        table.add_row("Audio Codec", info.audio_codec or "None")
        table.add_row("Bitrate", f"{info.bitrate // 1000} kbps" if info.bitrate else "N/A")
        console.print(table)
    else:
        print(f"--- Media Probe: {filepath.name} ---")
        print(f"Duration: {info.formatted_duration} ({info.duration:.2f}s)")
        print(f"Resolution: {info.width}x{info.height}")
        print(f"FPS: {info.fps}")
        print(f"Video Codec: {info.video_codec}")
        print(f"Audio Codec: {info.audio_codec}")


def cmd_shorts(args):
    input_path = Path(args.input).resolve()
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    out_name = args.output or f"short_{input_path.stem}_{timestamp}.mp4"
    output_path = get_dir("exported") / out_name

    bgm = Path(args.bgm).resolve() if args.bgm else None
    watermark = Path(args.watermark).resolve() if args.watermark else None

    if HAS_RICH:
        console.print(f"[bold cyan]Rendering Short (9:16 vertical)...[/bold cyan]")
        console.print(f"Input: [magenta]{input_path.name}[/magenta] -> Output: [green]{output_path.name}[/green]")
        console.print(f"Mode: [yellow]{args.mode}[/yellow] | FPS: [yellow]{args.fps}[/yellow]")

    update_fn, stop_fn = create_progress_bar("Rendering 9:16 Short")
    try:
        render_shorts(
            input_path=input_path,
            output_path=output_path,
            mode=args.mode,
            bgm_path=bgm,
            bgm_volume=args.bgm_volume,
            voice_volume=args.voice_volume,
            watermark_path=watermark,
            watermark_position=args.watermark_pos,
            target_fps=args.fps,
            progress_callback=update_fn
        )
    finally:
        stop_fn()

    if HAS_RICH:
        console.print(f"[bold green]✓ Successfully exported to:[/bold green] {output_path}")
    else:
        print(f"Exported to: {output_path}")


def cmd_landscape(args):
    input_path = Path(args.input).resolve()
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    res_label = "4k" if args.res == "4k" else "1080p"
    out_name = args.output or f"landscape_{res_label}_{input_path.stem}_{timestamp}.mp4"
    output_path = get_dir("exported") / out_name

    bgm = Path(args.bgm).resolve() if args.bgm else None
    watermark = Path(args.watermark).resolve() if args.watermark else None

    if HAS_RICH:
        console.print(f"[bold cyan]Rendering Landscape (16:9 {res_label.upper()})...[/bold cyan]")
        console.print(f"Input: [magenta]{input_path.name}[/magenta] -> Output: [green]{output_path.name}[/green]")

    update_fn, stop_fn = create_progress_bar(f"Rendering 16:9 {res_label.upper()}")
    try:
        render_landscape(
            input_path=input_path,
            output_path=output_path,
            resolution=args.res,
            mode=args.mode,
            bgm_path=bgm,
            bgm_volume=args.bgm_volume,
            voice_volume=args.voice_volume,
            watermark_path=watermark,
            watermark_position=args.watermark_pos,
            target_fps=args.fps,
            progress_callback=update_fn
        )
    finally:
        stop_fn()

    if HAS_RICH:
        console.print(f"[bold green]✓ Successfully exported to:[/bold green] {output_path}")
    else:
        print(f"Exported to: {output_path}")


def cmd_merge(args):
    inputs = [Path(p).resolve() for p in args.inputs]
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    out_name = args.output or f"merged_{timestamp}.mp4"
    output_path = get_dir("exported") / out_name

    if HAS_RICH:
        console.print(f"[bold cyan]Merging {len(inputs)} clips...[/bold cyan]")
        for i, p in enumerate(inputs, 1):
            console.print(f"  {i}. {p.name}")

    update_fn, stop_fn = create_progress_bar("Merging clips")
    try:
        merge_clips(
            clip_paths=inputs,
            output_path=output_path,
            target_width=args.width,
            target_height=args.height,
            target_fps=args.fps,
            progress_callback=update_fn
        )
    finally:
        stop_fn()

    if HAS_RICH:
        console.print(f"[bold green]✓ Merged video exported to:[/bold green] {output_path}")
    else:
        print(f"Exported to: {output_path}")


def cmd_trim(args):
    input_path = Path(args.input).resolve()
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    out_name = args.output or f"trimmed_{input_path.stem}_{timestamp}.mp4"
    output_path = get_dir("exported") / out_name

    update_fn, stop_fn = create_progress_bar("Trimming clip")
    try:
        trim_clip(
            input_path=input_path,
            output_path=output_path,
            start_time=args.start,
            end_time=args.end,
            duration=args.duration,
            fast_copy=args.fast,
            progress_callback=update_fn
        )
    finally:
        stop_fn()

    if HAS_RICH:
        console.print(f"[bold green]✓ Trimmed video exported to:[/bold green] {output_path}")
    else:
        print(f"Exported to: {output_path}")


def interactive_menu():
    if not HAS_RICH:
        print("Rich is required for interactive mode. Run with arguments instead.")
        return

    while True:
        console.print("\n[bold cyan]═══ VIDEO ENGINE CONTROL CENTER ═══[/bold cyan]")
        console.print("1. [bold]Make 9:16 Vertical Short / Reel / TikTok[/bold]")
        console.print("2. [bold]Make 16:9 Landscape YouTube Video (1080p / 4K)[/bold]")
        console.print("3. [bold]Merge Multiple Clips from raw_photages[/bold]")
        console.print("4. [bold]Trim / Cut a Clip[/bold]")
        console.print("5. [bold]Inspect / Probe Video File[/bold]")
        console.print("6. [bold]Workspace Status & File Overview[/bold]")
        console.print("0. [bold red]Exit[/bold red]\n")

        choice = Prompt.ask("Choose an action", choices=["1", "2", "3", "4", "5", "6", "0"], default="1")

        if choice == "0":
            console.print("[dim]Goodbye![/dim]")
            break
        elif choice == "6":
            cmd_status(None)
        elif choice == "5":
            raw_files = list_files(get_dir("raw")) + list_files(get_dir("exported"))
            if not raw_files:
                console.print("[yellow]No video files found to probe. Add some into raw_photages/[/yellow]")
                continue
            console.print("\nAvailable files:")
            for i, f in enumerate(raw_files, 1):
                console.print(f"  {i}. {f.name} ({f.parent.name}/)")
            sel = int(Prompt.ask("Select file #", default="1")) - 1
            if 0 <= sel < len(raw_files):
                args = argparse.Namespace(file=raw_files[sel])
                cmd_probe(args)
        elif choice == "1":
            raw_files = list_files(get_dir("raw"))
            if not raw_files:
                console.print("[yellow]No video files found in raw_photages/. Please drop video clips into raw_photages/ first![/yellow]")
                continue
            console.print("\nSelect input video from raw_photages/:")
            for i, f in enumerate(raw_files, 1):
                console.print(f"  {i}. {f.name}")
            sel = int(Prompt.ask("Select video #", default="1")) - 1
            input_file = raw_files[sel]

            mode = Prompt.ask("Aspect Mode", choices=["blur_pad", "center_crop", "fit_black_bars"], default="blur_pad")

            # Check BGM
            ref_audio = list_files(get_dir("references"), extensions=(".mp3", ".wav", ".m4a", ".aac"))
            bgm = None
            if ref_audio and Confirm.ask("Add background music from refrences/?"):
                for i, a in enumerate(ref_audio, 1):
                    console.print(f"  {i}. {a.name}")
                asel = int(Prompt.ask("Select audio #", default="1")) - 1
                bgm = ref_audio[asel]

            # Check Watermark
            ref_images = list_files(get_dir("references"), extensions=(".png", ".jpg", ".webp"))
            wm = None
            if ref_images and Confirm.ask("Add watermark / logo overlay from refrences/?"):
                for i, img in enumerate(ref_images, 1):
                    console.print(f"  {i}. {img.name}")
                imsel = int(Prompt.ask("Select logo #", default="1")) - 1
                wm = ref_images[imsel]

            args = argparse.Namespace(
                input=input_file,
                output=None,
                mode=mode,
                bgm=bgm,
                bgm_volume=0.18,
                voice_volume=1.0,
                watermark=wm,
                watermark_pos="top_right",
                fps=30
            )
            cmd_shorts(args)
        elif choice == "2":
            raw_files = list_files(get_dir("raw"))
            if not raw_files:
                console.print("[yellow]No video files found in raw_photages/. Please drop video clips into raw_photages/ first![/yellow]")
                continue
            for i, f in enumerate(raw_files, 1):
                console.print(f"  {i}. {f.name}")
            sel = int(Prompt.ask("Select video #", default="1")) - 1
            input_file = raw_files[sel]

            res = Prompt.ask("Resolution", choices=["1080p", "4k"], default="1080p")
            mode = Prompt.ask("Aspect Mode", choices=["fit_black_bars", "blur_pad", "center_crop"], default="fit_black_bars")

            ref_audio = list_files(get_dir("references"), extensions=(".mp3", ".wav", ".m4a", ".aac"))
            bgm = None
            if ref_audio and Confirm.ask("Add background music from refrences/?"):
                for i, a in enumerate(ref_audio, 1):
                    console.print(f"  {i}. {a.name}")
                asel = int(Prompt.ask("Select audio #", default="1")) - 1
                bgm = ref_audio[asel]

            args = argparse.Namespace(
                input=input_file,
                output=None,
                res=res,
                mode=mode,
                bgm=bgm,
                bgm_volume=0.15,
                voice_volume=1.0,
                watermark=None,
                watermark_pos="top_right",
                fps=60
            )
            cmd_landscape(args)
        elif choice == "3":
            raw_files = list_files(get_dir("raw"))
            if len(raw_files) < 2:
                console.print("[yellow]Need at least 2 video clips in raw_photages/ to merge![/yellow]")
                continue
            console.print(f"Merging all {len(raw_files)} files in raw_photages/ sequentially:")
            for i, f in enumerate(raw_files, 1):
                console.print(f"  {i}. {f.name}")
            if Confirm.ask("Proceed with merge?"):
                args = argparse.Namespace(
                    inputs=raw_files,
                    output=None,
                    width=1920,
                    height=1080,
                    fps=30
                )
                cmd_merge(args)
        elif choice == "4":
            raw_files = list_files(get_dir("raw"))
            if not raw_files:
                console.print("[yellow]No video files found in raw_photages/.[/yellow]")
                continue
            for i, f in enumerate(raw_files, 1):
                console.print(f"  {i}. {f.name}")
            sel = int(Prompt.ask("Select video #", default="1")) - 1
            input_file = raw_files[sel]

            start = Prompt.ask("Start time (e.g. 00:00:10 or 10)", default="0")
            end = Prompt.ask("End time (e.g. 00:00:45 or empty for none)", default="")
            fast = Confirm.ask("Use fast stream copy without re-encoding?", default=True)

            args = argparse.Namespace(
                input=input_file,
                output=None,
                start=start,
                end=end if end else None,
                duration=None,
                fast=fast
            )
            cmd_trim(args)


def main():
    parser = argparse.ArgumentParser(
        description="Video Engine - Automated high performance video editing and rendering pipeline",
        formatter_class=argparse.ArgumentDefaultsHelpFormatter
    )
    parser.add_argument("--interactive", "-i", action="store_true", help="Launch interactive control center UI")
    subparsers = parser.add_subparsers(dest="command")

    # Status
    subparsers.add_parser("status", help="Show workspace directories and file status")

    # Probe
    probe_p = subparsers.add_parser("probe", help="Inspect video/audio file properties")
    probe_p.add_argument("file", help="Path to video or audio file")

    # Shorts
    shorts_p = subparsers.add_parser("shorts", help="Render vertical 9:16 Short/Reel/TikTok")
    shorts_p.add_argument("input", help="Input video file")
    shorts_p.add_argument("--output", "-o", help="Output filename in exported/")
    shorts_p.add_argument("--mode", "-m", choices=["blur_pad", "center_crop", "fit_black_bars"], default="blur_pad", help="Aspect conversion mode")
    shorts_p.add_argument("--bgm", help="Path to background music file")
    shorts_p.add_argument("--bgm-volume", type=float, default=0.18, help="BGM volume level (0.0 to 1.0)")
    shorts_p.add_argument("--voice-volume", type=float, default=1.0, help="Original voice volume level")
    shorts_p.add_argument("--watermark", help="Path to watermark / logo image")
    shorts_p.add_argument("--watermark-pos", default="top_right", choices=["top_right", "top_left", "bottom_right", "bottom_left", "center"])
    shorts_p.add_argument("--fps", type=int, default=30, help="Output frame rate")

    # Landscape
    land_p = subparsers.add_parser("landscape", help="Render YouTube 16:9 Landscape Video")
    land_p.add_argument("input", help="Input video file")
    land_p.add_argument("--output", "-o", help="Output filename in exported/")
    land_p.add_argument("--res", choices=["1080p", "4k"], default="1080p", help="Target resolution")
    land_p.add_argument("--mode", "-m", choices=["fit_black_bars", "blur_pad", "center_crop"], default="fit_black_bars")
    land_p.add_argument("--bgm", help="Path to background music file")
    land_p.add_argument("--bgm-volume", type=float, default=0.15)
    land_p.add_argument("--voice-volume", type=float, default=1.0)
    land_p.add_argument("--watermark", help="Path to watermark / logo image")
    land_p.add_argument("--watermark-pos", default="top_right")
    land_p.add_argument("--fps", type=int, default=60, help="Output frame rate")

    # Merge
    merge_p = subparsers.add_parser("merge", help="Merge multiple video clips sequentially")
    merge_p.add_argument("inputs", nargs="+", help="Input video files")
    merge_p.add_argument("--output", "-o", help="Output filename in exported/")
    merge_p.add_argument("--width", type=int, default=1920)
    merge_p.add_argument("--height", type=int, default=1080)
    merge_p.add_argument("--fps", type=int, default=30)

    # Trim
    trim_p = subparsers.add_parser("trim", help="Trim / slice a video clip")
    trim_p.add_argument("input", help="Input video file")
    trim_p.add_argument("--start", "-s", required=True, help="Start time (e.g. 00:00:10 or 10)")
    trim_p.add_argument("--end", "-e", help="End time (e.g. 00:00:45)")
    trim_p.add_argument("--duration", "-d", type=float, help="Duration in seconds")
    trim_p.add_argument("--output", "-o", help="Output filename in exported/")
    trim_p.add_argument("--fast", action="store_true", help="Use stream copy without re-encoding")

    args = parser.parse_args()

    if args.interactive or len(sys.argv) == 1:
        interactive_menu()
    elif args.command == "status":
        cmd_status(args)
    elif args.command == "probe":
        cmd_probe(args)
    elif args.command == "shorts":
        cmd_shorts(args)
    elif args.command == "landscape":
        cmd_landscape(args)
    elif args.command == "merge":
        cmd_merge(args)
    elif args.command == "trim":
        cmd_trim(args)
    else:
        parser.print_help()


if __name__ == "__main__":
    main()
