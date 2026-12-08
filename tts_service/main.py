import hashlib
import os
import re
from pathlib import Path

import edge_tts
from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field

APP_DIR = Path(__file__).parent
CACHE_DIR = Path(os.getenv('TTS_CACHE_DIR', '/tmp/polycards-tts-cache'))
CACHE_DIR.mkdir(parents=True, exist_ok=True)
TOKEN = os.getenv('TTS_API_TOKEN', '').strip()

VOICES = {
    'pl': 'pl-PL-ZofiaNeural',
    'en': 'en-US-AvaNeural',
    'es': 'es-ES-ElviraNeural',
    'fr': 'fr-FR-DeniseNeural',
    'de': 'de-DE-KatjaNeural',
    'it': 'it-IT-ElsaNeural',
    'pt': 'pt-BR-FranciscaNeural',
}
MALE_VOICES = {
    'pl': 'pl-PL-MarekNeural',
    'en': 'en-US-AndrewNeural',
    'es': 'es-ES-AlvaroNeural',
    'fr': 'fr-FR-HenriNeural',
    'de': 'de-DE-ConradNeural',
    'it': 'it-IT-DiegoNeural',
    'pt': 'pt-BR-AntonioNeural',
}
ALLOWED_VOICES = set(VOICES.values()) | set(MALE_VOICES.values())

app = FastAPI(title='PolyCards Natural Audio', version='1.0.0')
app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=False,
    allow_methods=['GET', 'POST', 'OPTIONS'],
    allow_headers=['Content-Type', 'X-API-Token'],
)

class TTSRequest(BaseModel):
    text: str = Field(min_length=1, max_length=1000)
    language: str = Field(default='en', min_length=2, max_length=5)
    voice: str | None = None

@app.get('/health')
async def health():
    return {'ok': True, 'service': 'PolyCards Edge TTS', 'male_voices': True}

@app.post('/tts')
async def make_audio(body: TTSRequest, x_api_token: str | None = Header(default=None)):
    if not TOKEN:
        raise HTTPException(status_code=503, detail='Configure TTS_API_TOKEN no servidor.')
    if x_api_token != TOKEN:
        raise HTTPException(status_code=401, detail='Token inválido.')
    text = re.sub(r'\s+', ' ', body.text).strip()
    if not text:
        raise HTTPException(status_code=400, detail='Texto vazio.')
    voice = body.voice if body.voice in ALLOWED_VOICES else VOICES.get(body.language, VOICES['en'])
    key = hashlib.sha256(f'{voice}|-5%|+0Hz|{text}'.encode('utf-8')).hexdigest()
    target = CACHE_DIR / f'{key}.mp3'
    if not target.exists():
        try:
            communicate = edge_tts.Communicate(text, voice, rate='-5%', pitch='+0Hz')
            await communicate.save(str(target))
        except Exception as exc:
            target.unlink(missing_ok=True)
            raise HTTPException(status_code=502, detail=f'Falha ao gerar áudio: {type(exc).__name__}') from exc
    return FileResponse(target, media_type='audio/mpeg', filename='polycards.mp3', headers={'Cache-Control': 'public, max-age=86400'})
