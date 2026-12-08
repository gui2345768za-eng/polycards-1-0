# PolyCards PWA — iPhone + Windows com sincronização

Esta versão web/PWA substitui a interface CustomTkinter quando quiser usar o mesmo conjunto de cartões no iPhone e no computador. Os dados são armazenados no Supabase e protegidos por Row Level Security (RLS).

## 1. Criar banco na nuvem
1. Crie um projeto em https://supabase.com.
2. Abra **SQL Editor** e execute todo o conteúdo de `supabase_schema.sql`.
3. Em **Project Settings → API** (ou Connect), copie Project URL e a chave pública **anon/publishable**. Nunca use `service_role` no navegador.
4. Cole URL e chave em `config.js` ou configure pela tela inicial da aplicação.

## 2. Publicar o aplicativo na Vercel
O `index.html` está na raiz do repositório. Importe `gui2345768za-eng/polycards-1-0` na Vercel e deixe **Root Directory** na raiz do repositório (padrão). O arquivo `vercel.json` já configura o projeto como site estático, sem build, usando a raiz como diretório de saída.

A Vercel publicará o app estático diretamente. Não selecione `tts_service` como Root Directory: essa pasta contém somente a API de áudio, não a interface. O app também pode ser hospedado em outro serviço estático HTTPS.

Depois abra a URL HTTPS publicada no Windows e no iPhone. Crie uma conta e entre com o mesmo e-mail e senha nos dois dispositivos.

## 3. Adicionar no iPhone 15
1. Abra a URL publicada no Safari.
2. Toque em **Compartilhar**.
3. Escolha **Adicionar à Tela de Início**.
4. Abra o ícone PolyCards na tela inicial e entre na mesma conta do Windows.

## 4. Migrar cartões do PolyCards Desktop 0.2
No diretório que contém `polycards.db`, execute:

```powershell
python export_legacy.py .\polycards.db .\polycards_backup.json
```

Guarde o JSON como backup. Nesta primeira entrega, a importação em massa do JSON ainda precisa ser feita por uma ferramenta de migração (não cole o JSON no campo de frases). Você pode reimportar listas de frases pelo menu Importar, usando `frase — tradução`.

## O que esta versão oferece
- Interface responsiva para iPhone e computador.
- Conta por e-mail/senha no Supabase Auth.
- Banco compartilhado na nuvem com políticas RLS por usuário.
- Criar/importar, pesquisar, editar e excluir cartões.
- Revisão espaçada sincronizada.
- **Revisar novamente:** modos *Pendentes*, *Última sessão* e *Todos os cartões* (veja abaixo).
- **Diálogos completos** em inglês e polonês, com tradução em português e vozes feminina e masculina.
- Pronúncia pelo mecanismo de voz do navegador/sistema (SpeechSynthesis).
- Shell PWA com cache para abrir a interface sem rede; alterações de cartões e revisões exigem conexão para sincronizar.

## Limitações desta entrega
- Sem o serviço de áudio configurado, o áudio usa vozes disponíveis no iOS/Safari e Windows.
- Não há edição offline com fila de sincronização nesta primeira versão; para gravar alterações, conecte-se à internet.
- O desktop Python 0.2 e a PWA não sincronizam automaticamente entre si. Para usar o mesmo banco, abra a PWA também no Windows. A migração inicial das frases do SQLite pode ser feita reimportando as listas ou adicionando importador JSON numa próxima revisão.
- A chave pública Supabase é própria para o navegador; a segurança dos dados depende das políticas RLS incluídas no SQL.

### Migração automática do backup JSON
Depois de executar `export_legacy.py`, abra a PWA no computador, entre na conta, vá a **Importar**, selecione `polycards_backup.json` e clique em **Importar backup JSON**. O importador ignora duplicatas encontradas na biblioteca já sincronizada.

## Revisar novamente
Na aba **Revisar** há três modos:
- **Pendentes**: o fluxo normal de repetição espaçada.
- **Última sessão**: repete exatamente os cartões avaliados na última sessão de pendentes (guardado neste aparelho).
- **Todos os cartões**: revisa a biblioteca inteira em ordem aleatória, mesmo que não estejam vencidos.

Quando não há pendentes (ou ao terminar uma revisão), a tela mostra os botões *Repetir última sessão* e *Revisar todos os cartões*. Os modos de repetição são **prática livre**: não alteram o agendamento (intervalo, facilidade, data de vencimento) dos cartões. Só a sessão de *Pendentes* define a "última sessão".

## Diálogos
A aba **Diálogos** traz 12 conversas (6 em inglês e 6 em polonês) em três situações: cafeteria, apresentações e trabalho. Cada fala tem tradução em português (que pode ser ocultada), botão para ouvir a fala e botão **Ouvir diálogo completo** (com destaque da fala atual e botão Parar).
- O primeiro falante usa voz feminina e o outro masculina, conforme o texto de cada diálogo.
- Para adicionar diálogos, edite `dialogues.js` (formato `[falante, texto, tradução]`).
- **Voz masculina neural:** publique novamente o `tts_service` no Render (o `main.py` agora aceita as vozes masculinas Andrew/Marek etc.). Sem essa atualização, o serviço antigo responde com a voz feminina também nas falas masculinas.
- Sem serviço neural, o app usa as vozes do aparelho: tenta escolher uma voz masculina/feminina pelo nome e, se não achar, ajusta o tom da voz.

## Áudio mais natural — Edge TTS (opcional)
A PWA pode usar vozes neurais Edge TTS, que soam mais naturais que a voz básica do navegador. O áudio é gerado por um pequeno serviço Python separado; não é necessário deixar o PC ligado depois de hospedar esse serviço.

### Publicar o serviço de áudio no Render
O serviço de áudio é separado da interface. Para publicá-lo no Render, conecte o mesmo repositório e crie um Web Service usando `tts_service` como **Root Directory**. O arquivo `render.yaml` na raiz também contém a configuração do serviço.
1. Build command: `pip install -r requirements.txt`
2. Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
3. Em Environment, crie `TTS_API_TOKEN` com um segredo longo e aleatório. Não publique esse token no Git.
4. Publique o serviço e copie a URL HTTPS gerada pelo Render.

### Conectar a PWA ao áudio neural
1. Abra PolyCards → Importar → **Voz neural Edge TTS**.
2. Cole a URL HTTPS do serviço e o valor de `TTS_API_TOKEN`.
3. Toque em **Salvar áudio** e depois em **Testar voz**.
4. Use o botão de áudio dos cartões. A primeira geração pode demorar um pouco; o serviço guarda o MP3 em cache para reutilizar depois.

As configurações de áudio ficam salvas apenas no navegador/aparelho atual. Para usar a mesma voz neural no PC e no celular, repita os passos 1–3 nos dois dispositivos com a mesma URL e o mesmo token. Sem isso, o celular usa a voz nativa disponível no navegador, que pode soar diferente ou ter qualidade inferior.

Vozes femininas: polonês Zofia, inglês Ava (EUA), espanhol Elvira, francês Denise, alemão Katja, italiano Elsa e português brasileiro Francisca. Vozes masculinas: polonês Marek, inglês Andrew, espanhol Alvaro, francês Henri, alemão Conrad, italiano Diego e português Antonio. Se o serviço estiver indisponível, o aplicativo tenta usar a voz instalada no aparelho.

**Privacidade e disponibilidade:** o texto da frase é enviado ao serviço de voz para gerar o MP3. Não envie conteúdo privado. Edge TTS usa um serviço online da Microsoft por meio da biblioteca `edge-tts`, não uma API oficial com SLA; a disponibilidade e as vozes podem mudar. Para uso comercial ou requisitos de disponibilidade, prefira um provedor oficial de síntese neural com credenciais próprias.
