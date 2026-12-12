"""Rebuild a public metadata index. Never download or proxy films."""
import concurrent.futures, html, json, re, urllib.request
from pathlib import Path
root = Path(__file__).parent
site = 'https://www.mosfilm.ru'
def get(url):
    with urllib.request.urlopen(url,timeout=8) as r:
        return r.read().decode()
def norm(s):
    return re.sub(r'[^а-яa-z0-9]', '',s.lower().replace('ё','е'))
def official(block, **row):
    main=block.split('data-value="thyphlo"')[0]
    ids=set(re.findall(r'data-tab-src="https://rutube\.ru/play/embed/([0-9a-f]{32})/?"',main))
    if len(ids)==1: row['rutube']=ids.pop()
    return row

def movie(path):
    try:
        page = get(site+path)
        title = html.unescape(re.search(r'<h1 class="lead-movie__title [^"]+">([^<]+)</h1>',page)[1]).strip()
        year = int(re.search(r'lead-movie__item-value [^"]+">([12][0-9]{3})</span>',page)[1])
        if 'id="modal-movie-season-' in page and '>телефильм<' in page:
            result=[]
            for season,body in re.findall(r'id="modal-movie-season-(\d+)"(.*?)(?=modal-video-player__video|$)',page,re.S):
                for episode,tab in re.findall(r'data-value="episode(\d+)">([^\n]*?)</div></div>',body):
                    match=re.search(r'data-tab-src="https://www.youtube.com/embed/([a-zA-Z0-9_-]{11})"',tab)
                    if not match: continue
                    vid=match[1]
                    try: meta=json.loads(get('https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v='+vid))
                    except Exception: continue
                    label=meta['title']
                    if meta['author_url'].lower()!='https://www.youtube.com/@mosfilmruofficial': continue
                    if not norm(label).startswith(norm(title)) or re.search(r'трейлер|фрагмент|тизер|анонс|отрывок|trailer|shorts',label,re.I): continue
                    if not re.search(r'серия\s*'+episode+r'\b',label,re.I): continue
                    result.append(official(tab,title=title,year=year,id=vid,path=path,season=int(season),episode=int(episode)))
            return result
        if page.count('id="modal-movie-') != 1: return
        block = page.split('id="modal-movie-1"')[1].split('modal-video-player__video')[0]
        if 'value="all"' not in block or '>Фильм<' not in block: return
        vid = re.search(r'data-tab-src="https://www.youtube.com/embed/([a-zA-Z0-9_-]{11})"',block)[1]
        url='https://www.youtube.com/watch?v='+vid
        meta=json.loads(get('https://www.youtube.com/oembed?format=json&url='+url))
        label=meta['title']
        if meta['author_url'].lower()!='https://www.youtube.com/@mosfilmruofficial': return
        if not norm(label).startswith(norm(title)) or str(year) not in label: return
        if re.search(r'трейлер|тизер|фрагмент|отрывок|серия|часть|анонс|shorts|trailer|teaser|тизер|сцена',label,re.I): return
        return official(block,title=title,year=year,id=vid,path=path)
    except Exception as err:
        print(path,type(err).__name__)
if __name__=='__main__':
    paths=sorted(set(re.findall(r'href="(/cinema/films/[a-zA-Z0-9_-]+/)"',get(site+'/cinema/'))))
    with concurrent.futures.ThreadPoolExecutor(3) as pool:
        films=[v for f in pool.map(movie,paths) if f for v in (f if isinstance(f,list) else [f])]
    if not films: raise SystemExit('No verified records. Keeping previous file.')
    previous=json.loads((root/'films.json').read_text(encoding='utf8'))
    if len(films)<len(previous)*0.8 or len(films)>3000:
        raise SystemExit('Unexpected coverage. Keeping previous file.')
    print(len(paths),len(films))
    (root/'films.json').write_text(json.dumps(films,ensure_ascii=False,indent=2),encoding='utf8')

