#!/usr/bin/env python3
"""Render public Substack RSS into crawlable HTML. No browser proxy or API key."""
import argparse,datetime,email.utils,html,json,re,time,urllib.request,urllib.parse,xml.etree.ElementTree as ET
from pathlib import Path
from html.parser import HTMLParser
ROOT=Path(__file__).resolve().parents[1]
FEED='https://selfhealingit.substack.com/feed'
class PlainText(HTMLParser):
 def __init__(self):super().__init__();self.parts=[]
 def handle_data(self,data):self.parts.append(data)
def plain(value):
 p=PlainText();p.feed(value or '');return ' '.join(' '.join(p.parts).split())
def safe_url(value):
 p=urllib.parse.urlsplit(value or '')
 return value if p.scheme=='https' and p.hostname else ''
def parse_feed(raw):
 root=ET.fromstring(raw);posts=[];seen=set()
 for item in root.findall('./channel/item'):
  title=plain(item.findtext('title'));url=safe_url(item.findtext('link'))
  if not title or not url or urllib.parse.urlsplit(url).hostname!='selfhealingit.substack.com' or url in seen:continue
  seen.add(url)
  try:date=email.utils.parsedate_to_datetime(item.findtext('pubDate')).astimezone(datetime.timezone.utc)
  except (TypeError,ValueError):continue
  summary=plain(item.findtext('description'))
  if len(summary)>175:summary=summary[:172].rsplit(' ',1)[0]+'…'
  posts.append({'title':title,'url':url,'date':date.date().isoformat(),'displayDate':date.strftime('%b %d, %Y').replace(' 0',' '),'description':summary})
 posts.sort(key=lambda x:x['date'],reverse=True)
 if not posts:raise ValueError('Feed has no valid public articles; keeping the existing snapshot')
 return posts[:12]
def render(posts,limit):
 out=[]
 for p in posts[:limit]:
  e=lambda k:html.escape(p[k],quote=True)
  out.append(f'<a class="article-card" href="{e("url")}" target="_blank" rel="noopener"><time datetime="{e("date")}">{e("displayDate")}</time><h3>{e("title")}</h3><p>{e("description")}</p><span class="read-article">Read on Substack</span></a>')
 return '\n'.join(out)
def sync(raw):
 posts=parse_feed(raw);changed=[];pending={}
 for name,limit in [('index.html',3),('ideas.html',9)]:
  path=ROOT/name;old=path.read_text();new,count=re.subn(r'<!-- SUBSTACK:START -->.*?<!-- SUBSTACK:END -->',lambda _: '<!-- SUBSTACK:START -->\n'+render(posts,limit)+'\n<!-- SUBSTACK:END -->',old,flags=re.S)
  if count!=1:raise ValueError(f'Expected one article region in {name}, found {count}')
  if old!=new:pending[path]=new;changed.append(name)
 data=json.dumps({'feed':FEED,'articles':posts},ensure_ascii=False,indent=2)+'\n'
 path=ROOT/'substack.json'
 if not path.exists() or path.read_text()!=data:pending[path]=data;changed.append(path.name)
 for path,value in pending.items():path.write_text(value)
 print('Updated: '+', '.join(changed) if changed else 'Feed is current; no changes.')
 return posts
if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--feed-file');args=parser.parse_args()
 if args.feed_file:raw=Path(args.feed_file).read_bytes()
 else:
  for attempt in range(3):
   try:
    req=urllib.request.Request(FEED,headers={'User-Agent':'SalimGheewallaWebsite/1.0 (+https://gheewalla.org)','Accept':'application/rss+xml,application/xml,text/xml'})
    with urllib.request.urlopen(req,timeout=30) as response:raw=response.read(4000000)
    break
   except Exception:
    if attempt==2:raise
    time.sleep(5*(attempt+1))
 sync(raw)
