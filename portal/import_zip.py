"""Read Markdown and raster images only. Never extract paths from an archive."""
import hashlib, io, json, re, sys, zipfile
from pathlib import Path, PurePosixPath
from unicodedata import normalize

out = Path(sys.argv[1]) / 'media'
out.mkdir(parents=True, exist_ok=True)
def natural(name):
    return [int(x) if x.isdigit() else x.casefold() for x in re.split(r'([0-9]+)', name)]

def load(name, source):
    pages, images, seen = [], {}, set()
    with zipfile.ZipFile(source) as archive:
        files = archive.infolist()
        if len(files)>2000 or sum(x.file_size for x in files)>128*1024**2:
            raise ValueError(name+' 文件过多或解压后超过 128 MiB')
        for item in files:
            path = PurePosixPath(normalize('NFC',item.filename.replace('\\','/')))
            if path.is_absolute() or '..' in path.parts or ':' in str(path):
                raise ValueError('无效路径 '+str(path))
            if item.is_dir() or any(p.startswith('.') or p=='__MACOSX' for p in path.parts):
                continue
            key = str(path)
            if key.casefold() in seen:
                raise ValueError('重复文件 '+key)
            seen.add(key.casefold())
            ext = path.suffix.lower()
            if ext in ('.png','.jpg','.jpeg','.webp','.gif','.avif'):
                data = archive.read(item)
                dest = out/(hashlib.sha256(data).hexdigest()[:24]+ext)
                dest.write_bytes(data)
                images[key] = 'media/'+dest.name
            if ext not in ('.md','.markdown'):
                continue
            stem = re.sub(r'^\d+[_.、 -]+','',path.stem).strip()
            if stem.lower() in ('readme','全书','质量检查报告','目录','toc','license','质检报告'):
                continue
            body = archive.read(item).decode('utf-8-sig').strip()
            if not body:
                raise ValueError('空文档 '+key)
            ref = stem.lower() in ('参考资料','参考文献','references','延伸阅读')
            pages.append(dict(path=key, stem=stem, body=body, ref=ref,
                              date='%04d-%02d-%02d'%item.date_time[:3]))
    pages.sort(key=lambda p:(p['ref'],natural(p['path'])))
    if not pages:
        raise ValueError(name+' 没有可发布的 Markdown')
    return dict(name=name,pages=pages,images=images)

packs = {}
for file in sorted(Path('imports').iterdir(), key=lambda p:natural(p.name)):
    if file.suffix.lower()!='.zip':
        continue
    name = re.sub(r'^\d+[_.、 -]+','',file.stem).strip()
    if not name or name in packs:
        raise ValueError('课程名为空或重复 '+name)
    packs[name] = load(name,file)
# Existing content stays available until a replacement ZIP is provided.
if '机器学习' not in packs:
    buffer = io.BytesIO()
    with zipfile.ZipFile(buffer,'w') as archive:
        for f in [*Path('章节').glob('*.md'),*Path('images').glob('*'),Path('参考资料.md')]:
            archive.writestr(zipfile.ZipInfo(f.as_posix(),(2026,12,28,0,0,0)),f.read_bytes())
    packs = {'机器学习':load('机器学习',buffer), **packs}
print(json.dumps(list(packs.values()),ensure_ascii=False))
