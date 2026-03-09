---
aluno: nao informado
tipo_de_aula: ao vivo
nivel_cefr: A1
idade_aluno: 17
nivel_aluno: A1
unidade: Unit 3
tema_gramatical: articles (a/an/no article); question formation in simple present
tema_vocabular: food; shopping; clothes for special occasions; online shopping
modelo_pedagogico: ESA
total_exercicios_avaliados: 7
total_html_correcao_automatica: 4
total_html_apoio_autoavaliacao: 2
total_nao_interativos: 1
activity_types_usados: quiz, gap_fill, scramble, short_answer
formato_entrega: external
estrutura_pagina: uma-pagina
data_proposta: 2026-03-09
status: propostas-unidade-geradas
---

# Propostas de Interatividade da Unidade — Unit 3 — Food and Shopping

**Nível CEFR:** A1
**Idade do aluno:** 17
**Nível do aluno:** A1
**Tipo de aula:** ao vivo
**Modelo pedagógico:** ESA
**Escopo:** Unidade completa

---

## Matriz de Decisão de Interatividade

| Exercício | Tipo | Etapa | Status final | Justificativa |
|-----------|------|-------|--------------|---------------|
| Exercício 1 | gap_fill_open | Study | html_correcao_automatica | Gabarito fechado, poucas respostas possíveis e boa aderência a correção automática. |
| Exercício 2 | ordering | Study | html_correcao_automatica | Ordem correta é única e o formato favorece interação por palavras embaralhadas. |
| Exercício 3 | pair_work_conversation | Activate | nao_interativo | Conversa autêntica curta, melhor mediada pelo professor em aula ao vivo. |
| Exercício 4 | pair_work_conversation | Activate | html_apoio_autoavaliacao | Ganha com scaffold e modelo visual, mas sem resposta única verificável. |
| Exercício 5 | writing_guided | Activate | html_apoio_autoavaliacao | Estrutura guiada cabe bem em apoio com checklist e modelo, sem correção rígida. |
| Exercício 6 | outro (listening_multiple_choice) | Engage | html_correcao_automatica | Questões objetivas de múltipla escolha com gabarito e dependência clara de áudio. |
| Exercício 7 | reading_qa | Study | html_correcao_automatica | O material já está em múltipla escolha, então `quiz` é o encaixe mais direto. |

---

## Estratégia de Variação da Unidade

- Total de propostas HTML detalhadas: 6
- Activity types planejados: `quiz` (2), `gap_fill` (1), `scramble` (1), `short_answer` (2)
- Meta de diversidade aplicável: média — pelo menos 4 activity types distintos
- Repetições justificadas: `quiz` se repete porque listening e reading já estão em múltipla escolha no material original; `short_answer` se repete porque speaking e writing exigem apoio, não correção binária
- Tipos complexos liberados nesta unidade: nenhum

---

## Propostas HTML com Correção Automática

## Proposta 1: Exam Preparation Listening

**Exercício de origem:** Exercício 6 — outro (listening_multiple_choice)
**Arquivo de origem:** Unit_3_Review_Food_Shopping.md
**Referência original:** 5A-5B
**Status de interatividade:** html_correcao_automatica
**Activity type proposto:** `quiz`
**Activity type alternativo:** `true_false`
**Etapa pedagógica:** Engage
**Habilidade:** listening
**Tipo de aula:** ao vivo
**Imagem:** Não
**Áudios no exercício:** 2
**Imagens no exercício:** 0
**Uso:** Em aula
**Vinculação:** Independente
**Gabarito disponível:** Sim — ver seção GABARITO do arquivo processado, Exercício 6
**Campos técnicos obrigatórios quando aplicável:** `feedback_mode`, `answer_mode`, uso de `partial`

### O que o aluno vê

Uma tela com instrução curta, botão de áudio para cada parte, barra de progresso por item e uma pergunta por vez com quatro alternativas grandes e clicáveis.

### Como o aluno interage

1. O aluno ouve a Parte A ou a Parte B.
2. Escolhe uma alternativa por pergunta.
3. Recebe feedback imediato e avança para a próxima questão.

### Padrão de feedback

- Feedback ao acertar: alternativa fica verde e aparece uma mensagem curta como `Correct`.
- Feedback ao errar: alternativa fica vermelha, volta ao estado normal após 1 segundo e permite nova tentativa.
- Feedback ao completar tudo: mostra pontuação final da atividade, mensagem motivacional e botões `Try Again` e `Next`.

### Conteúdo da atividade

**Parte A**

1. Where is the woman shopping?
   a. In a grocery store.
   b. Online.
   c. In a jewelry store.
   d. In a shopping mall.
2. Where are these people?
   a. In a candy store.
   b. At home.
   c. In a coffee shop.
   d. In a grocery store.
3. What can you buy at Enrique's thrift store?
   a. Jewelry, sweaters, coffee.
   b. Electronics, junk food, and furniture.
   c. Clothes, toys, and books.
   d. Clothes, furniture, and books.
4. Why doesn't the man want to go shopping?
   a. He doesn't have any money.
   b. He's tired.
   c. He doesn't need any shoes.
   d. It isn't the weekend.
5. Where are the people going?
   a. To the candy store.
   b. Home.
   c. To the shopping mall.
   d. To the grocery store.
6. What does the man need?
   a. Tomatoes, milk, and lettuce.
   b. Bread and cheese.
   c. Milk and ice cream.
   d. Carrots, lettuce, and cheese.

**Parte B**

1. What kind of laptop does the woman need?
   a. An expensive one.
   b. A good one.
   c. An old one.
   d. An average one.
2. Who has an electronics store?
   a. Hugo.
   b. Hugo's father.
   c. Hugo's brother.
   d. Hugo's uncle.
3. When are they going to the store?
   a. Right now.
   b. Tomorrow.
   c. Later.
   d. This weekend.
4. What does the man like?
   a. The woman's tablet.
   b. The woman's shoes.
   c. The woman's coat.
   d. The woman's phone.
5. Where did the woman get the coat?
   a. At a thrift store.
   b. Online.
   c. At a shopping mall.
   d. From a friend.
6. What does the woman say about the coat?
   a. It's new.
   b. It's old.
   c. It's nice.
   d. It's ugly.

### Notas para o Desenvolvedor

- Respostas aceitas: Parte A `1:c`, `2:d`, `3:d`, `4:b`, `5:a`, `6:a`; Parte B `1:b`, `2:d`, `3:b`, `4:c`, `5:a`, `6:b`
- Requer áudio externo
- Ordem dos itens: fixa
- Timer: Não
- `feedback_mode`: `instant_check`
- `answer_mode` por item: `single`
- Uso de `partial`: não
- `audio.mode`: `teacher-controlled`

#### Áudios desta atividade

| Nome do arquivo | Descrição / origem esperada | Onde aparece ou como é acionado | `audio.mode` |
|-----------------|-----------------------------|---------------------------------|--------------|
| `audio_1.mp3` | Parte A do listening com falas curtas sobre compras e alimentos | Botão Play da Parte A | `teacher-controlled` |
| `audio_2.mp3` | Parte B do listening com duas conversas e três perguntas por conversa | Botão Play da Parte B | `teacher-controlled` |

## Proposta 2: Exam Preparation Reading

**Exercício de origem:** Exercício 7 — reading_qa
**Arquivo de origem:** Unit_3_Review_Food_Shopping.md
**Referência original:** 6A
**Status de interatividade:** html_correcao_automatica
**Activity type proposto:** `quiz`
**Activity type alternativo:** `text_reveal`
**Etapa pedagógica:** Study
**Habilidade:** reading (+ writing)
**Tipo de aula:** ao vivo
**Imagem:** Não
**Áudios no exercício:** 0
**Imagens no exercício:** 0
**Uso:** Ambos
**Vinculação:** Independente
**Gabarito disponível:** Sim — ver seção GABARITO do arquivo processado, Exercício 7
**Campos técnicos obrigatórios quando aplicável:** `feedback_mode`, `answer_mode`, uso de `partial`

### O que o aluno vê

O texto `Online Shopping` no topo, seguido por cinco questões em cards ou por etapas, com alternativas clicáveis e progresso visível.

### Como o aluno interage

1. Lê o texto-base.
2. Responde às perguntas de múltipla escolha.
3. Recebe feedback imediato por item.

### Padrão de feedback

- Feedback ao acertar: alternativa correta fica verde e o item é marcado como concluído.
- Feedback ao errar: alternativa fica vermelha e o aluno pode tentar outra vez.
- Feedback ao completar tudo: mostra `5 / 5` ou pontuação equivalente, mensagem motivacional e botão `Next`.

### Conteúdo da atividade

**Texto-base**

> **Online Shopping**
>
> Why do I shop online? Hi, I'm Angela. I'm a student, and I also have a job, so I don't have a lot of time. I can still go shopping, though... online! You can shop online any time you want to, even at night. That's my favorite time! When I shop online, I can look at new clothes, and I can see their prices in different online stores. That way, I can be sure that I'm getting the best price. For me, there's only one problem with online shopping: I can't see my friends and have a cup of coffee at the mall!

1. Where does Angela usually go shopping?
   a. At a shopping mall.
   b. Online.
   c. At thrift stores.
   d. At a coffee shop.
2. Why does Angela have very little time for shopping?
   a. Because she spends too much time with her friends.
   b. Because she spends too much time online.
   c. Because she has school and work.
   d. Because she likes to see new clothes.
3. When is Angela's favorite time to shop?
   a. At night.
   b. In the morning.
   c. In the afternoon.
   d. Any time.
4. Why does Angela look at different online stores?
   a. Because it's fun.
   b. Because she sees a lot of clothes.
   c. Because she wants to get the best price.
   d. Because she spends time with her friends.
5. What is one problem with online shopping, for Angela?
   a. It's very expensive.
   b. She buys too many clothes.
   c. She has a cup of coffee.
   d. She doesn't see her friends.

### Notas para o Desenvolvedor

- Respostas aceitas: `1:b`, `2:c`, `3:a`, `4:c`, `5:d`
- Ordem dos itens: fixa
- Timer: Não
- `feedback_mode`: `instant_check`
- `answer_mode` por item: `single`
- Uso de `partial`: não

## Proposta 3: Accuracy Practice

**Exercício de origem:** Exercício 1 — gap_fill_open
**Arquivo de origem:** Unit_3_Review_Food_Shopping.md
**Referência original:** 1A
**Status de interatividade:** html_correcao_automatica
**Activity type proposto:** `gap_fill`
**Activity type alternativo:** `cloze_bank`
**Etapa pedagógica:** Study
**Habilidade:** grammar
**Tipo de aula:** ao vivo
**Imagem:** Não
**Áudios no exercício:** 0
**Imagens no exercício:** 0
**Uso:** Ambos
**Vinculação:** Independente
**Gabarito disponível:** Sim — ver seção GABARITO do arquivo processado, Exercício 1
**Campos técnicos obrigatórios quando aplicável:** `feedback_mode`, `answer_mode`, uso de `partial`

### O que o aluno vê

Seis frases curtas com lacunas e um botão `Check`. A instrução aparece no topo com destaque para `a`, `an` e `-`.

### Como o aluno interage

1. Digita uma resposta em cada lacuna.
2. Clica em `Check`.
3. Vê quais itens estão corretos e quais precisam ser revisados.

### Padrão de feedback

- Feedback ao acertar: a lacuna correta fica verde.
- Feedback ao errar: a lacuna incorreta fica vermelha e pode ser editada.
- Feedback ao completar tudo: mostra quantos itens corretos foram obtidos e oferece `Try Again` ou `Next`.

### Conteúdo da atividade

Complete the sentences with *a*, *an*, or `-` (if no article is needed).

1. We need ___________ bread.
2. Do you want ___________ apple?
3. I like ___________ cheese on my hamburger.
4. Let's put ___________ carrot in the salad.
5. ___________ banana is my favorite snack.
6. Luis doesn't drink ___________ milk.

### Notas para o Desenvolvedor

- Respostas aceitas: `1:-`, `2:an`, `3:-`, `4:a`, `5:a`, `6:-`
- Normalização: `trim`, lowercase; aceitar `-` ou campo vazio apenas se a implementação suportar explicitamente esse valor como `no article`
- Ordem dos itens: fixa
- Timer: Não
- `feedback_mode`: `submit_check`
- `answer_mode`: `global`
- Uso de `partial`: sim — mostrar `X / 6 correct`

## Proposta 4: Question Formulation

**Exercício de origem:** Exercício 2 — ordering
**Arquivo de origem:** Unit_3_Review_Food_Shopping.md
**Referência original:** 2A
**Status de interatividade:** html_correcao_automatica
**Activity type proposto:** `scramble`
**Activity type alternativo:** `drag_order`
**Etapa pedagógica:** Study
**Habilidade:** grammar
**Tipo de aula:** ao vivo
**Imagem:** Não
**Áudios no exercício:** 0
**Imagens no exercício:** 0
**Uso:** Ambos
**Vinculação:** Independente
**Gabarito disponível:** Sim — ver seção GABARITO do arquivo processado, Exercício 2
**Campos técnicos obrigatórios quando aplicável:** `feedback_mode`, `granularity`, uso de `partial`

### O que o aluno vê

Seis linhas independentes com fichas de palavras embaralhadas. Cada linha tem uma área de montagem da pergunta e um botão `Check`.

### Como o aluno interage

1. Clica ou arrasta palavras para montar a pergunta.
2. Usa `Check` para validar a frase inteira.
3. Reorganiza as palavras se necessário.

### Padrão de feedback

- Feedback ao acertar: a linha é travada e fica verde.
- Feedback ao errar: a linha mostra erro e volta a aceitar novas tentativas.
- Feedback ao completar tudo: aparece resumo da pontuação e botão `Next`.

### Conteúdo da atividade

1. favorite / your / what / food / is ?
2. like / do / any / you / vegetables ?
3. you / eat / a lot / junk / food / do / of ?
4. birthday / eat / cake / your / do / you / on ?
5. buy / much / do / food / organic / you ?
6. shopping / what's / your / list / on ?

### Notas para o Desenvolvedor

- Respostas aceitas:
  `1: what is your favorite food?`
  `2: do you like any vegetables?`
  `3: do you eat a lot of junk food?`
  `4: do you eat cake on your birthday?`
  `5: do you buy much organic food?`
  `6: what's on your shopping list?`
- Normalização: ignorar maiúsculas/minúsculas e aceitar apóstrofo reto em `what's`
- Ordem dos itens: fixa; palavras embaralhadas dentro de cada item
- Timer: Não
- `feedback_mode`: `progressive_reveal`
- `granularity`: `word`
- Uso de `partial`: não

---

## Propostas HTML com Autoavaliação/Apoio

## Proposta 5: Speaking

**Exercício de origem:** Exercício 4 — pair_work_conversation
**Arquivo de origem:** Unit_3_Review_Food_Shopping.md
**Referência original:** 3A-3B
**Status de interatividade:** html_apoio_autoavaliacao
**Activity type proposto:** `short_answer`
**Activity type alternativo:** `dialogue_choice`
**Etapa pedagógica:** Activate
**Habilidade:** speaking
**Tipo de aula:** ao vivo
**Imagem:** Não
**Áudios no exercício:** 0
**Imagens no exercício:** 0
**Uso:** Ambos
**Vinculação:** Independente
**Gabarito disponível:** Não — usar apoio ou respostas modelo
**Campos técnicos obrigatórios quando aplicável:** `feedback_mode`, `scaffold_steps`, uso de `partial`

### O que o aluno vê

Um card com o modelo do livro, campos curtos para planejar a fala e um checklist final de autoavaliação. A tela é dividida em `My dish`, `We need`, `We have`, `Why I want to make it`.

### Como o aluno interage

1. Lê o modelo fornecido.
2. Preenche respostas curtas para organizar suas ideias.
3. Usa `Show model` e o checklist para comparar e se preparar para falar.

### Padrão de feedback

- Feedback ao acertar: não se aplica como correção binária; o aluno recebe confirmação visual ao completar cada campo.
- Feedback ao errar: não há marcação de erro; o sistema orienta com prompts e modelo.
- Feedback ao completar tudo: mostra checklist final e botão `Next`.

### Conteúdo da atividade

**Parte A**

Take turns telling a partner about a dish you want to make. What do you need to buy? Use a dictionary to look up words you don't know.

*I want to make a salad. We need lettuce and tomatoes. We have carrots, so we don't need those. What do you want to make?*

**Parte B**

Get together with another pair of students. Take turns describing the dish you want to make and the ingredients in it. If possible, explain why you want to make the dish.

### Notas para o Desenvolvedor

- Sem respostas aceitas fechadas
- Exibir modelo do livro em bloco visível
- Incluir checklist de self-check:
  `I named my dish`
  `I said what I need to buy`
  `I said what I already have`
  `I gave a reason`
- Ordem dos itens: fixa
- Timer: Não
- `feedback_mode`: `self_check`
- `scaffold_steps`: `{ step1: modeled, step2: guided, step3: independent }`
- Uso de `partial`: não
- Como `html_apoio_autoavaliacao`, usar botão `Show model` em vez de validação rígida

## Proposta 6: Writing

**Exercício de origem:** Exercício 5 — writing_guided
**Arquivo de origem:** Unit_3_Review_Food_Shopping.md
**Referência original:** 4A
**Status de interatividade:** html_apoio_autoavaliacao
**Activity type proposto:** `short_answer`
**Activity type alternativo:** `picture_description`
**Etapa pedagógica:** Activate
**Habilidade:** writing
**Tipo de aula:** ao vivo
**Imagem:** Não
**Áudios no exercício:** 0
**Imagens no exercício:** 0
**Uso:** Ambos
**Vinculação:** Independente
**Gabarito disponível:** Não — usar apoio ou respostas modelo
**Campos técnicos obrigatórios quando aplicável:** `feedback_mode`, `scaffold_steps`, uso de `partial`

### O que o aluno vê

Quatro perguntas-guia em sequência, sentence starters opcionais e uma caixa final para escrever o parágrafo completo. Há um botão `Show model/answer` com um modelo genérico, não único.

### Como o aluno interage

1. Responde às quatro perguntas em campos curtos.
2. Usa essas respostas para escrever o parágrafo final.
3. Compara sua produção com o modelo e marca o checklist.

### Padrão de feedback

- Feedback ao acertar: não há correção automática; o sistema confirma o preenchimento dos passos.
- Feedback ao errar: não se aplica; o foco é apoio e organização.
- Feedback ao completar tudo: mostra checklist final e mensagem de conclusão.

### Conteúdo da atividade

Write a short paragraph about your favorite place to shop for clothes for special occasions (weddings, graduations, ceremonies, etc.). Answer the questions in your paragraph.

- What is the name of the store?
- Is the store online?
- Why do you like shopping there? (two reasons)
- How often do you shop there?

### Notas para o Desenvolvedor

- Sem respostas aceitas fechadas
- Incluir sentence starters como apoio:
  `The name of the store is...`
  `It is / is not online.`
  `I like shopping there because...`
  `I shop there...`
- Incluir checklist de self-check:
  `I named the store`
  `I said if it is online`
  `I gave two reasons`
  `I said how often I shop there`
- Ordem dos itens: fixa
- Timer: Não
- `feedback_mode`: `self_check`
- `scaffold_steps`: `{ step1: modeled, step2: guided, step3: independent }`
- Uso de `partial`: não
- Como `html_apoio_autoavaliacao`, o botão `Show model/answer` deve revelar um parágrafo-modelo curto apenas para comparação

---

## Exercícios Mantidos como Não Interativos

| Exercício | Tipo | Etapa | Motivo |
|-----------|------|-------|--------|
| Exercício 3 | pair_work_conversation | Activate | É uma troca oral pessoal, curta e diretamente vinculada ao Exercício 2; em aula ao vivo funciona melhor como prática mediada pelo professor do que como HTML separado. |

---

## Decisão de Estrutura de Página

**Recomendação:** Uma página com navegação por abas

**Justificativa:** Uma única página com assets externos locais mantém a unidade simples, offline e fácil de conduzir no Zoom. Também preserva a progressão ESA, a barra de progresso global e a transição natural entre atividades controladas e apoio à produção.

**Estrutura proposta:**
`index.html` concentra todas as seis atividades HTML em sequência pedagógica, com uma aba ou painel por atividade. `app.css` controla tema, estados pedagógicos e responsividade. `app.js` gerencia dados, progresso, feedback e navegação. O diretório `audio/` armazena os dois arquivos do listening. Não há necessidade de `images/` nesta unidade, mas a estrutura pode existir vazia por consistência do projeto.

**Mapa da navegação:**
Atividade 1 Ex. 6 Listening -> Atividade 2 Ex. 7 Reading -> Atividade 3 Ex. 1 Accuracy Practice -> Atividade 4 Ex. 2 Question Formulation -> pausa mediada pelo professor para Ex. 3 -> Atividade 5 Ex. 4 Speaking Support -> Atividade 6 Ex. 5 Writing Support -> Tela de resultado final

---

## Notas para o Desenvolvedor

### Resumo técnico
- Arquivos esperados: `index.html`, `app.css`, `app.js`
- Activity types a implementar: `quiz` (2), `gap_fill` (1), `scramble` (1), `short_answer` (2)
- Exercícios com verificação automática: Exercício 1, Exercício 2, Exercício 6, Exercício 7
- Exercícios com autoavaliação/apoio: Exercício 4, Exercício 5
- Exercícios que requerem áudio externo: Exercício 6
- Padrões de feedback usados: `instant_check`, `submit_check`, `progressive_reveal`, `self_check`
- Timer: nenhuma atividade com timer
- Barra de progresso: sim, 6 atividades HTML
- Política de assets: sem CDN, sem fontes externas, sem bibliotecas JS externas
- Mídia esperada: `audio/` por caminhos relativos do projeto; `images/` não é necessária nesta unidade

### Imagens — resumo global
- Nenhuma imagem necessária nesta unidade.

### Áudios — resumo global
- `audio/audio_1.mp3` — Parte A do listening sobre compras e alimentos — usado em: Proposta 1
- `audio/audio_2.mp3` — Parte B do listening com conversas sobre compras — usado em: Proposta 1

### Respostas aceitas — resumo
- Exercício 6, Parte A: `1:c`, `2:d`, `3:d`, `4:b`, `5:a`, `6:a`
- Exercício 6, Parte B: `1:b`, `2:d`, `3:b`, `4:c`, `5:a`, `6:b`
- Exercício 7: `1:b`, `2:c`, `3:a`, `4:c`, `5:d`
- Exercício 1: `1:-`, `2:an`, `3:-`, `4:a`, `5:a`, `6:-`
- Exercício 2: `1: what is your favorite food?`, `2: do you like any vegetables?`, `3: do you eat a lot of junk food?`, `4: do you eat cake on your birthday?`, `5: do you buy much organic food?`, `6: what's on your shopping list?`

### Notas para o Designer Visual
- Nível de engajamento visual: médio
- Tema/assunto da unidade: food, shopping, stores, online shopping, clothes for special occasions
