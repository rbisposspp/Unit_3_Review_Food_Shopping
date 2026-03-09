# Unit 3 Review - Food & Shopping

Projeto interativo de revisão de inglês (ESL), local-first, feito com **HTML + CSS + JavaScript vanilla** para uso em aula ao vivo (Zoom) e revisão posterior.

## Visão Geral

- Unidade: **Food & Shopping**
- Modelo pedagógico: **ESA**
- Perfil alvo: **A1**
- Entrega: página única com abas de atividades, progresso e resultado final

## Stack

- `index.html` - estrutura da interface
- `app.css` - estilos e tokens visuais (`--esl-*`)
- `app.js` - lógica das atividades, correção e progresso
- `audio/` - arquivos de áudio locais
- `images/` - imagens locais (quando necessário)

## Estrutura do Projeto

```text
.
├── index.html
├── app.css
├── app.js
├── audio/
│   ├── audio_1.mp3
│   └── audio_2.mp3
├── images/
└── TOOLS/
    ├── 01-transcritor_independent.md
    ├── 02-planejador_independent.md
    ├── 03-idealizador_independent.md
    ├── 04-desenvolvedor_independent.md
    └── _build_unit3_review_food_shopping.py
```

## Como Rodar Localmente

### Opção 1: abrir direto

Abra `index.html` no navegador.

### Opção 2: servidor local (recomendado)

```bash
python3 -m http.server 8000
```

Depois acesse: `http://127.0.0.1:8000`

## Build / Regeneração

Quando o projeto for mantido via assembler:

```bash
python3 TOOLS/_build_unit3_review_food_shopping.py
```

## Validação Rápida

```bash
node --check app.js
```

Checklist manual:

- abas e navegação (`Check`, `Reset`, `Next`)
- correção dos exercícios
- barra de progresso da sessão
- áudio (`Play` / `Pause`) nas partes corretas
- layout funcional em desktop e mobile

## Convenções Importantes

- manter estados globais: `.state-correct`, `.state-incorrect`, `.state-partial`, `.selected`
- manter telemetria pedagógica: evento `esl:attempt`
- sem dependências externas (CDN, frameworks, fontes remotas)
- caminhos relativos para mídia (ex.: `audio/audio_1.mp3`)

## Documentação de Apoio

- Guia de contribuição: [AGENTS.md](./AGENTS.md)
- Fluxo pedagógico e pipeline: arquivos em `TOOLS/`
