# Checklist antes do lançamento

Pedido do usuário em 2026-12-19: resolver os 11 itens de "Antes do lançamento" do `docs/roadmap.md`.

## O que a conferência mostrou

| Item | Situação em 2026-12-19 | O que fazer |
| --- | --- | --- |
| Chaves no front-end | Nenhum valor do `.env` nem do `.env.prod.local` nos pacotes do app e do site; só `VITE_API_URL`, `NODE_ENV` e a versão | Registrar |
| HTTPS | Redireciona nos três endereços; HSTS no site e no app, falta na API | Cabeçalho na API |
| Cookies e análise de visitas | Só o cookie da sessão; sem análise | Resposta do usuário: ele fará um sistema próprio de marketing, com UTM. Nada entra agora, e sem cookie de análise não há banner |
| Open Graph | Título e descrição, sem imagem nem endereço | Imagem 1200×630 e os campos que faltam |
| Favicon | App com SVG e ícones do manifest; site só com SVG | `.ico` e `apple-touch-icon` nos dois |
| Sitemap e robots | 404 no site; no app `/robots.txt` devolve a página do sistema | Gerar no site, arquivo no app |
| Velocidade | Site 100; app 64, com um arquivo de 2,8 MB: as telas exportam o componente e o roteador não as separa | Separar por tela, sem perder o campo sem internet (AD-128) |
| Links | Só o endereço canônico da 404 | Tirar o canônico da 404 |
| Validação | Todo formulário tem schema; falta ver na tela | Enviar vazio e inválido no Contato e no cadastro |
| Spam | Limite por IP no Contato; no cadastro o limite é por e-mail + IP, então um IP manda chave a quantos e-mails quiser. O IP que a API vê atrás da Railway parece ser o do proxy | Conferir o IP, limite só por IP no pedido de chave, campo isca |

## Ordem

1. Diagnóstico temporário do IP em `/health` (só mostra a quem chama os próprios dados), medir em produção e tirar.
2. API: HSTS, IP do visitante, limite do pedido de chave e campo isca.
3. Site: Open Graph, ícones, sitemap, robots e 404.
4. App: robots, descrição, ícones e separação por tela.
5. Conferência na tela, Lighthouse de novo, links no ar depois do envio, registro e roadmap.
