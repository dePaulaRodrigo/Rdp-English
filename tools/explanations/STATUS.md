# Reescrita das explicações no padrão de 21/12/2026

Pedido do Rodrigo (21/12/2026): reescrever todas as explicações de gramática do site no padrão de `claude/padrao-explicacoes.md` (seção de 21/12/2026) e atualizar o ebook no Notion com o mesmo conteúdo. Ordem: C1–C2, B2, B1, A2, A1 (as mais finas primeiro).

Para cada lição: escrever `tools/explanations/<id>.pt.html` e `.en.html` (todos os casos, inclusive raros; conferir os fatos), injetar, `node tools/build.mjs`, conferir no celular (360–390 px, claro e escuro, sem estouro horizontal), publicar; depois o capítulo do ebook (o conteúdo do capítulo antigo no Notion pode ter casos que faltam no site: incorporar). Os exercícios ainda não cobrem os casos novos: tarefa separada, depois.

Ferramentas de apoio (recriar no espaço de trabalho; não estão no repositório): (1) mostrar a explicação atual da lição e o capítulo do ebook lado a lado, a partir de um fetch da página inteira do ebook salvo em arquivo; (2) conferir estouro horizontal a 360 px com Playwright (prévia que carrega `app.css` e a explicação em `.card > .expl`); (3) gerar o arquivo de inserção do Notion (linha `<i>Nível …</i>` original + marca roxa "Reescrito…" + saída de `build.py --notion`) e imprimir o corpo antigo do capítulo, que vai inteiro no `old_str` (até antes de "### 🔁 Revisão" ou do próximo `#`/`##`).

Lições da parte 16 (collocations, register, near-synonyms, false-friends, discourse-markers) ficam no "Ebook C1–C2: precisão e naturalidade (rascunho)", não no ebook de gramática. A lição `will` corresponde aos capítulos 28 e 29.

| Cap. | Lição | Nível | Site | Ebook |
| --- | --- | --- | --- | --- |
| 65 | `mixed-conditionals` — Mixed Conditionals | C1 | feito (f307eb2) | feito |
| 66A | `subjunctive` — The Subjunctive | C1 | feito (890be8e) | feito |
| 74 | `inversion` — Inversion for Emphasis | C1 | feito (04415a3) | feito |
| 74A | `cleft-sentences` — Cleft Sentences and Emphasis | C1 | feito (97beaaa) | feito |
| C1–C2 | `collocations` — Collocations | C1 | feito (ecf8ea5) | feito |
| C1–C2 | `register` — Register: Informal, Neutral and Formal | C1 | feito (5c311ab) | feito |
| C1–C2 | `near-synonyms` — Near-Synonyms and Connotation | C2 | feito (1d6bc54) | feito |
| C1–C2 | `false-friends` — Advanced False Friends and Portuguese Patterns | C1 | feito (a92a0a1) | feito |
| C1–C2 | `discourse-markers` — Linking Words and Hedging | C1 | feito (20ba9dd) | feito |
| 23 | `be-used-to` — Be Used To and Get Used To | B2 | feito (7eb43b0) | feito |
| 24A | `past-perfect-continuous` — Past Perfect Continuous | B2 | feito (d4f8ca1) | feito |
| 36 | `modals-perfect` — Modals + Present Perfect | B2 | feito (a78faee) | feito |
| 42 | `the-more-the-better` — The More…, The Better | B2 | feito (b2718fb) | feito |
| 54 | `verb-patterns-meaning` — Verbs That Change Meaning: Stop, Remember, Try | B2 | feito (2f14c9d) | feito |
| 58 | `causative` — Causative: Have / Get Something Done | B2 | feito (11c0ca6) | feito |
| 61 | `get-passive` — The Get Passive | B2 | feito (49c8682) | feito |
| 64 | `third-conditional` — Third Conditional | B2 | feito (8cd3287) | feito |
| 66 | `wish` — Wish, If Only, I'd Rather | B2 | feito (bb89097) | feito |
| 68 | `relative-clauses-2` — Relative Clauses: Commas, Whom, Which | B2 | feito (4abd71d) | feito |
| 68A | `whatever-no-matter` — Whatever, Whoever, No Matter | B2 | feito (933c788) | feito |
| 68B | `participle-clauses` — Participle Clauses | B2 | feito (7c9cf4f) | feito |
| 69 | `conjunctions` — Linking Words: Contrast and Addition | B2 | feito (97d5120) | feito |
| 70 | `purpose-cause-result` — Purpose, Cause and Result | B2 | feito (e94857e) | feito |
| 72 | `reported-questions` — Reported and Indirect Questions | B2 | feito (5ecfd59) | feito |
| 75 | `one-word-or-two` — One Word or Two? | B2 | feito (1c2c2cb) | feito |
| 9 | `reflexives` — Reflexive and Possessive Pronouns | B1 | feito (d5a0e9f) | feito |
| 15 | `exist-be-a-thing` — Exist × There Be × Be a Thing | B1 | feito (1c33955) | feito |
| 24 | `past-perfect` — Past Perfect | B1 | feito (23532d3) | feito |
| 27 | `present-perfect-continuous` — Present Perfect Continuous | B1 | feito (696b334) | feito |
| 30 | `future-continuous` — Future Continuous and Future Perfect | B1 | feito (508854c) | feito |
| 33 | `be-able-to` — Can × Be Able To | B1 | feito (4fedea8) | feito |
| 34A | `be-supposed-to` — Be Supposed To | B1 | feito (bcf787d) | feito |
| 35A | `would-rather` — Would Rather, Prefer, Had Better | B1 | feito (fb0a104) | feito |
| 39 | `adjective-or-adverb` — Adjective or Adverb? | B1 | feito (abdd724) | feito |
| 40 | `ed-ing-adjectives` — -ED and -ING Adjectives | B1 | feito (a32ba1e) | feito |
| 43 | `so-such` — So, Such, Very, Too | B1 | feito (4eb4dfd) | feito |
| 45 | `compounds` — Compound Nouns and Adjectives | B1 | feito (661fc50) | feito |
| 48 | `either-neither-both` — Either, Neither, Both | B1 | feito (37e452f) | feito |
| 49 | `every-each-all` — Every, Each, All, Whole | B1 | feito (2ba2d1b) | feito |
| 52 | `like` — Like, Look Like, As | B1 | feito (1c3f336) | feito |
| 55 | `ing-after-prepositions` — -ING After Prepositions | B1 | feito (752c8f5) | feito |
| 57 | `make-let-allow` — Make, Let, Allow (and Make × Do) | B1 | feito (87a4eb9) | feito |
| 59 | `phrasal-verbs` — Phrasal Verbs | B1 | feito (af04922) | feito |
| 60 | `passive-voice` — The Passive Voice | B1 | feito (51eddc5) | feito |
| 63 | `second-conditional` — Second Conditional | B1 | feito (485ef75) | feito |
| 67 | `relative-clauses` — Relative Clauses: Who, Which, That, Where | B1 | feito (995ead2) | feito |
| 71 | `reported-speech` — Reported Speech | B1 | feito (f41f57e) | feito |
| 73 | `question-tags` — Question Tags | B1 | feito (afe9190) | feito |
| 9A | `one-ones` — One and Ones | A2 | feito (lição nova, 21/12/2026) | feito |
| 10 | `whose` — Whose | A2 | feito (b67f249) | feito |
| 18 | `have-expressions` — Expressions with HAVE and TAKE | A2 | feito (12fe5e7) | feito |
| 19 | `have-got` — Have × Have Got | A2 | feito (753308f) | feito |
| 20 | `past-simple` — Past Simple | A2 | feito (1931981) | feito |
| 21 | `past-continuous` — Past Continuous | A2 | feito (6b83c40) | feito |
| 22 | `used-to` — Used To | A2 | feito (23b33d6) | feito |
| 25 | `present-perfect` — Present Perfect | A2 | feito (492a92f) | feito |
| 25A | `s-possession-is-has` — 'S: Possession, Is or Has? | A2 | feito (512b5cc) | feito |
| 26 | `for-since-ago` — For, Since, Ago | A2 | feito (d07aeab) | feito |
| 28–29 | `will` — Future: Will, Going To and Present Continuous | A2 | feito (c71ae2c) | feito |
| 32 | `could` — Could | A2 | feito (6b933e3) | feito |
| 34 | `have-to-must` — Have To, Need, Must | A2 | feito (d361aec) | feito |
| 35 | `modal-verbs` — Modal Verbs: Advice and Possibility | A2 | feito (3332aa2) | feito |
| 38 | `adverbs` — Adverbs | A2 | feito (7f56c4b) | feito |
| 41 | `comparatives` — Comparatives and Superlatives | A2 | feito (8a7844d) | feito |
| 44 | `enough` — Enough | A2 | feito (665ce06) | feito |
| 47 | `some-any-few-little` — Few, Little, Some, Any, No | A2 | feito (fa6b06c) | feito |
| 49A | `other-another` — Other, Another, The Other(s) | A2 | feito (ee43f12) | feito |
| 49B | `most-almost` — Most, Most Of, Almost | A2 | feito (44eba8e) | feito |
| 51 | `prepositions-place` — Prepositions of Place and Movement | A2 | feito (b54d0a2) | feito |
| 53 | `verb-patterns` — Verb Patterns: To or -ING? | A2 | feito (f785e29) | feito |
| 56 | `get` — The Many Meanings of GET | A2 | feito (e5e448d) | feito |
| 62 | `first-conditional` — Zero and First Conditional | A2 | feito (0049bc6) | feito |
| 2 | `capital-letters` — Capital Letters | A1 | feito (d3be421) | feito |
| 3 | `numbers` — Numbers | A1 | feito (6840890) | feito |
| 4 | `nouns` — Nouns | A1 | feito (c40a780) | feito |
| 5 | `articles` — Articles | A1 | feito (c7d8b50) | feito |
| 6 | `pronouns` — Personal Pronouns and Possessives | A1 | feito (15b57b7) | feito |
| 7 | `possessive-s` — Possessive 's | A1 | feito (cb07bae) | feito |
| 8 | `demonstratives` — This, That, These, Those | A1 | feito (5353071) | feito |
| 11 | `question-words` — Question Words | A1 | feito (58e9493) | feito |
| 12 | `to-be` — The Verb To Be | A1 | feito (ca56c50) | feito |
| 13 | `to-be-past` — To Be in the Past | A1 | feito (acaeb24) | feito |
| 14 | `there-be` — There Be | A1 | feito (98d2ca1) | feito |
| 16 | `present-simple` — Present Simple | A1 | feito (a32ba1e) | feito |
| 16A | `imperatives` — Imperative and Let's | A1 | feito (ff21a62) | feito |
| 17 | `present-continuous` — Present Continuous | A1 | em andamento (2026-12-22 08:03 UTC) | — |
| 31 | `can` — Can | A1 | em andamento (2026-12-22 08:03 UTC) | — |
| 37 | `adjectives` — Adjectives | A1 | em andamento (2026-12-22 08:03 UTC) | — |
| 46 | `many-much` — Many, Much, A Lot Of | A1 | em andamento (2026-12-22 08:03 UTC) | — |
| 50 | `in-on-at-time` — In, On, At (Time) | A1 | em andamento (2026-12-22 08:03 UTC) | — |
