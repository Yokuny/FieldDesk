---
name: fielddesk-mcp
description: MCPs do harness do Field Desk — Context7 (documentação de bibliotecas), shadcn (registry de componentes), Asaas (documentação e chamadas à API de pagamentos) e ElevenLabs (imagens, vídeo, voz e agentes de voz, por plugin) — e o que dizer ao usuário quando um deles está ausente ou falhando: onde criar a API key e como inseri-la no VS Code (.vscode/mcp.json) e no Claude Code (.mcp.json). Use quando a demanda precisar do Context7, do Asaas ou da ElevenLabs e as ferramentas do MCP não estiverem presentes, derem 401 ou erro de conexão. Trigger em "context7", "asaas", "elevenlabs", "voz", "áudio", "mcp", "api key", "chave de API", "401".
---

# MCPs do harness

A regra de quando usar e quando parar está em `AGENTS.md` (Regras gerais). Aqui fica só como orientar o usuário a conectar.

Os servidores estão em `.vscode/mcp.json` (VS Code) e `.mcp.json` (Claude Code). A key nunca fica versionada: no VS Code vem de um prompt (`inputs`, guardado no cofre do VS Code), no Claude Code de uma variável de ambiente.

## Context7

Sem conexão, diga ao usuário para criar a API key em https://context7.com/dashboard?tab=overview&apiKeyAction=create e inseri-la para poder continuar:

- **VS Code**: iniciar o servidor `context7` e colar a key no prompt `context7-api-key`.
- **Claude Code**: `"env": { "CONTEXT7_API_KEY": "<key>" }` no `~/.claude/settings.json` do usuário e reabrir o app. O app de desktop não lê o `~/.zshrc`. Conferido pelo terminal em 2026-12-18; no app de desktop, a confirmar depois de reabrir.

"Invalid API key" também aparece quando a variável não chega ao processo. Antes de pedir outra key, confira se ela está no `env` acima.

## shadcn

Só no Claude Code (`npx shadcn@latest mcp`), sem key. Serve para buscar e adicionar componentes ao `packages/ui` (`packages/ui/components.json`).

## Asaas

Sem o MCP presente, diga ao usuário para criar a chave em https://www.asaas.com/customerApiAccessToken/index (Integrações > Chaves de API; só administrador; a chave aparece uma única vez) e configurá-la para poder continuar:

- **VS Code**: iniciar o servidor `asaas` e colar a chave no prompt `asaas-api-key`.
- **Claude Code**: `export ASAAS_API_KEY='<chave>'` no `~/.zshrc`, com **aspas simples** (a chave começa com `$`), e reiniciar a sessão.

A chave vai no header `access_token`, sem `Bearer`. As ferramentas de documentação (`search`, `search-endpoints`, `get-endpoint`) respondem sem chave; a falta dela aparece como 401 `invalid_access_token` no `execute-request`.

Chave de produção começa com `$aact_prod_` (base `https://api.asaas.com/v3`); de sandbox, com `$aact_hmlg_` (base `https://api-sandbox.asaas.com/v3`). Cada uma só funciona no próprio ambiente.

## ElevenLabs

Conta Starter do usuário. No Claude Code vem pelo **plugin** oficial (MCP hospedado `https://api.us.elevenlabs.io/v1/mcp`, com geração de imagem, vídeo, voz e música, e as skills de voz, áudio e agentes), não pelo `.mcp.json`: o `.claude/settings.json` do projeto declara o marketplace `elevenlabs/plugin` e liga `elevenlabs@elevenlabs`. Sem API key: o acesso é por login OAuth na conta da ElevenLabs.

Sem o MCP presente ou pedindo login, diga ao usuário para:

- **Claude Code**: `claude plugin marketplace add elevenlabs/plugin`, `claude plugin install elevenlabs@elevenlabs` (uma vez por máquina, se o projeto não instalar sozinho), depois `claude mcp login plugin:elevenlabs:elevenlabs` e aprovar no navegador; em seguida `/reload-plugins` ou sessão nova.
- **VS Code**: iniciar o servidor `elevenlabs` do `.vscode/mcp.json` e aprovar o login no navegador.

Toda geração gasta os créditos do plano Starter: uma chamada por peça, nunca repetir a chamada para tentar de novo. Imagem ou áudio usado no produto (site, app) é arquivo versionado no repositório; o site e o app não chamam a ElevenLabs em tempo de execução nem guardam chave dela. Hoje nada da ElevenLabs está no ar: a ilustração da página Segurança deu lugar a uma foto (AD-403). A ElevenLabs é parceiro de terceiro: registrar em `docs/partners.md` quando o que foi gerado for ao ar.

## Datajud (não é MCP)

A API Pública do Datajud é chamada pela própria API do app (`apps/api/src/providers/datajudClient.ts`), não pelo agente. A chave pública do CNJ vai em `DATAJUD_API_KEY` no `.env` (ver `RUN_BOOK.md`); sem ela a busca responde `datajud_not_configured`.
