# Código por e-mail e lista de novidades — desenho (26/12/2026)

**Para quê:** o aluno guarda o código no e-mail; o Rodrigo forma uma lista para e-books, workshops e webinars de inglês.
**Aprovado pelo Rodrigo em 25/12/2026.** Os produtos pagos foram acrescentados por ele no mesmo dia.

**Regras**
- Opcional: nunca bloqueia a entrada. Aparece no código novo e em "Seu código".
- Duas permissões: receber o código e receber novidades (caixa desmarcada). A confirmação da lista vai na própria mensagem do código desde 28/12/2026, porque a segunda mensagem caiu no spam.
- A lista é só sobre inglês. Outros assuntos pedem outra autorização.
- O banco do site nunca guarda o e-mail. A lista fica no Brevo, sem o código.
- Brevo: registro de envios por 1 mês, sem guardar cópia do conteúdo (configurado pelo Rodrigo em 28/12/2026).

**Abordagens**
- A (escolhida): função no Supabase + Brevo. Envio, lista, confirmação e cancelamento num só serviço.
- B: guardar os e-mails no banco do site. Recusada: mais dados sob responsabilidade do Rodrigo.
- C: formulário pronto do Brevo. Recusada: não envia o código e quebra a CSP.

**Contra abuso:** `mail_gate` (código existente; limites por endereço, código, destinatário e dia); só palavras da lista do site entram na mensagem.

**Para ligar:** domínio, conta Brevo com o domínio autenticado, segredos da função, `MAIL_ON = true`, `PRIVACY_UPDATED`, teste real.
