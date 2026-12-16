"""Run with Python 3. Set DO_ROOT to a checkout of Divinum Officium."""
from pathlib import Path
import os,datetime,subprocess,concurrent.futures
root=Path(os.environ.get('DO_ROOT','../office')).resolve()
hours='Matutinum Laudes Prima Tertia Sexta Nona Vespera Completorium'.split()
days=[datetime.date(2026,12,16)+datetime.timedelta(days=i) for i in range(90)]
cache=Path('../raw');cache.mkdir(exist_ok=True)
def run(job):
 d,h=job
 p=cache/f'{d}-{h}.html'
 if p.exists():return
 args=f'date={d:%m-%d-%Y}&command=pray{h}&version=Monastic%20-%201963&lang2=English&priest=0'
 r=subprocess.run(['perl','-I.','-I..','officium.pl',args],cwd=root/'web/cgi-bin/horas',capture_output=True,timeout=45)
 assert r.returncode==0 and b'contrastbg' in r.stdout,(d,h,r.stderr[:250])
 if r.stderr:print(d,h,r.stderr[:160],flush=True)
 p.write_bytes(r.stdout)
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(5) as pool:
  list(pool.map(run,[(d,h) for d in days for h in hours]))
