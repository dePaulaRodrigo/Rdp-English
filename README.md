# Four Words

Site de exercícios de inglês para alunos brasileiros, com sessão por código de 4 palavras (sem login e sem senha).

## Arquivos
- `index.html`: só a estrutura da página. O código fica em `app.js` (telas, sessão, exercícios, textos da interface), o visual em `app.css` e o tema claro/escuro inicial em `theme.js`.
  - Sem scripts nem estilos embutidos: a política de segurança (CSP) não permite `'unsafe-inline'`. No HTML gerado, use `data-css="..."` em vez de `style="..."` (aplicado por `app.js`).
  - `node tools/build.mjs` atualiza os `?v=` de `index.html`: o navegador baixa de novo só o arquivo que mudou.
- `lessons/`: uma lição por arquivo, mais o catálogo gerado. Formato em `lessons/README.md`.
- `tools/build.mjs`: confere as lições e gera `lessons/catalog.js`. Rode `node tools/build.mjs` após qualquer mudança em `lessons/`, `app.js`, `app.css`, `theme.js` ou `curated.js`.
- `supabase-setup.sql`: configuração inicial do banco (Supabase).
- `supabase-protecao.sql`: limites contra abuso. Pode ser rodado de novo a cada atualização.

## Como o progresso é guardado
- No banco, só o hash SHA-256 do código, nunca o código.
- O site acessa o banco apenas por três funções (`create_session`, `get_session`, `save_session`); as tabelas são fechadas.
- No aparelho, uma cópia local indexada pelo hash serve para uso sem internet. Ao tocar em "Sair", ela é apagada depois do envio.
- O servidor junta cada envio com o que já está guardado, exercício por exercício (vale a alteração mais recente; a melhor nota é a maior das duas), com a linha travada (`supabase-juntar-no-servidor.sql`, 17/12/2026). Assim, dois aparelhos salvando ao mesmo tempo não apagam o progresso um do outro.
- Ao voltar ao site no mesmo aparelho, a tela abre na hora com a cópia local; o servidor é consultado em segundo plano e o progresso de outro aparelho entra assim que chega (dentro de uma lição, na próxima troca de tela).

## Regras
- Não mudar o `id` de uma lição ou de um exercício já publicado: o progresso dos alunos fica guardado por ele.
- Toda tabela nova no banco precisa nascer com RLS ativado e acesso direto revogado.
- A chave secreta do Supabase nunca entra neste repositório; só a chave pública (`sb_publishable_…`).
