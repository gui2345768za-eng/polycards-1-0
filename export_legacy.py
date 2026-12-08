"""Exporta cartões do SQLite do PolyCards Desktop para JSON para migração manual."""
import sqlite3, json, sys
from pathlib import Path
src=Path(sys.argv[1]) if len(sys.argv)>1 else Path('polycards.db')
out=Path(sys.argv[2]) if len(sys.argv)>2 else Path('polycards_backup.json')
if not src.exists(): raise SystemExit(f'Banco não encontrado: {src}')
con=sqlite3.connect(src); con.row_factory=sqlite3.Row
rows=con.execute('select front, back, language, voice, created_at, due_at, interval_days, ease, repetitions, last_review from cards order by id').fetchall()
out.write_text(json.dumps([dict(r) for r in rows],ensure_ascii=False,indent=2),encoding='utf-8')
print(f'{len(rows)} cartões exportados para {out.resolve()}')
