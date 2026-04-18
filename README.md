# LLM Chatbot Wrapper

Aplicativo web de chatbot inteligente que integra com a API da OpenRouter.

## Setup

1. Instale as dependências:
   - Na raiz: `npm install`
   - No frontend: `cd frontend && npm install`

2. Configure o `.env`:
   - Obtenha uma chave de API na OpenRouter
   - Defina `OPENROUTER_API_KEY` no arquivo `.env`
   - O modelo padrão é `gpt-oss-20b`, mas você pode alterar `LLM_MODEL` para outro modelo suportado

3. Execute o projeto:
   - Desenvolvimento: `npm run dev` (roda frontend e backend simultaneamente)
   - Produção: `npm start` (apenas backend, sirva o frontend buildado)

## Estrutura

- `backend/`: Servidor Node.js com Express
- `frontend/`: Aplicação React com Vite
- `.env`: Configurações da API

## Funcionalidades

- Interface de chat simples e responsiva
- Memória de contexto por conversa
- Integração com modelos LLM via OpenRouter
