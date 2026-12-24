"""把站点文件整理进 dist/，交给 Cloudflare Pages 发布。"""
import shutil
from pathlib import Path

root = Path(__file__).resolve().parent
dist = root / "dist"
include = ["index.html", "scene.html", "src", "vendor", "assets", "generated", "functions"]

if dist.exists():
    shutil.rmtree(dist)
dist.mkdir()
for name in include:
    source = root / name
    if not source.exists():
        raise SystemExit(f"缺少 {name}")
    target = dist / name
    if source.is_dir():
        shutil.copytree(source, target)
    else:
        shutil.copy2(source, target)

files = [p for p in dist.rglob("*") if p.is_file()]
total = sum(p.stat().st_size for p in files)
biggest = max(files, key=lambda p: p.stat().st_size)
print(f"dist: {len(files)} 个文件，{total/1024/1024:.2f} MB")
print(f"最大文件: {biggest.relative_to(dist)} {biggest.stat().st_size/1024/1024:.2f} MB")
if biggest.stat().st_size > 25 * 1024 * 1024:
    raise SystemExit("有文件超过 25 MB 限制")
