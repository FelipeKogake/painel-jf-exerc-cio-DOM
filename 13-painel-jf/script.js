/*
  ============================================================
  Painel Colaborador J&F — script.js (VERSÃO DO ALUNO)
  DAD 2026 | Instituto J&F — Escola de Tecnologia
  © 2026 Instituto J&F — Escola de Tecnologia. Todos os direitos reservados.

  PROJETO INCREMENTAL — este arquivo cresce aula a aula.
  ─────────────────────────────────────────────────────────
  Instruções:
  1. Abra o index.html no navegador com Live Server.
  2. Substitua cada PREENCHA_AQUI pelo seletor correto.
  3. F12 → Console: nenhuma variável pode retornar null.
  4. Critério: todos os console.log devem exibir elementos reais.

  Dica de depuração:
  Se retornar null → F12 → Elements → confira o id/classe no HTML.
  ============================================================
*/
'use strict';

// ══════════════════════════════════════════════════════════
// ✦ AULA 13 — DOM e Seleção de Elementos
// ══════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────
// TAREFA 1: getElementById
// Selecione a <section> com id="catalogo".
// Dica: getElementById recebe o nome do id SEM o símbolo #
// ─────────────────────────────────────────────────────────
const catalogo = document.getElementById("catalogo");
console.log('T1 catalogo:', catalogo);

// ─────────────────────────────────────────────────────────
// TAREFA 2: querySelector por tag
// Selecione a primeira tag <h2> da página.
// Dica: querySelector recebe seletor CSS → a tag é "h2"
// ─────────────────────────────────────────────────────────
const h2 = document.querySelector("h2");
console.log('T2 h2:', h2.textContent);

// ─────────────────────────────────────────────────────────
// TAREFA 3: querySelectorAll por classe
// Selecione TODOS os <li> com class="item".
// Dica: classe em CSS usa ponto → ".item"
// ─────────────────────────────────────────────────────────
const itens = document.querySelectorAll(".item");
console.log('T3 itens:', itens?.length);

// ─────────────────────────────────────────────────────────
// TAREFA 4: querySelector por atributo data-*
// Selecione o <li> com data-marca="seara".
// Dica: seletor de atributo CSS → [data-marca='seara']
// ─────────────────────────────────────────────────────────
const seara = document.querySelector("[data-marca='seara']");
console.log('T4 seara:', seara?.textContent.trim());

// ─────────────────────────────────────────────────────────
// TAREFA 5: querySelector por atributo data-*
// Selecione o <li> com data-marca="vigor".
// ─────────────────────────────────────────────────────────
const vigor = document.querySelector("[data-marca='vigor']");
console.log('T5 vigor:', vigor?.textContent.trim());

// ─────────────────────────────────────────────────────────
// TAREFA 6: pseudo-classe :first-child
// Selecione o PRIMEIRO <li> da lista.
// ─────────────────────────────────────────────────────────
const primeiro = document.querySelector(".item:first-child");
console.log('T6 primeiro:', primeiro?.textContent.trim());

// ─────────────────────────────────────────────────────────
// TAREFA 7: pseudo-classe :last-child
// Selecione o ÚLTIMO <li> da lista.
// ─────────────────────────────────────────────────────────
const ultimo = document.querySelector(".item:last-child");
console.log('T7 ultimo:', ultimo?.textContent.trim());

// ─────────────────────────────────────────────────────────
// TAREFA 8: combinador descendente
// Selecione o <button> que está dentro de <section>.
// Dica: "section button" → <button> descendente de <section>
// ─────────────────────────────────────────────────────────
const botao = document.querySelector("section button");
console.log('T8 botao:', botao?.textContent.trim());

// ─────────────────────────────────────────────────────────
// TAREFA 9: seletor combinado (duas classes)
// Selecione o <li> com AMBAS as classes: "item" E "destaque".
// Dica: .item.destaque (sem espaço = mesmo elemento)
// ─────────────────────────────────────────────────────────
const destaque = document.querySelector(".item.destaque");
console.log('T9 destaque:', destaque.textContent.trim());

// ─────────────────────────────────────────────────────────
// TAREFA 10: forEach para percorrer NodeList
// Percorra todos os .item e exiba cada um no console.
// Dica: itens.forEach((item, i) => { ... })
// ─────────────────────────────────────────────────────────
console.log('T10 — Todos os itens:');
itens.forEach(item => {
    console.log(`Produto: ${item.textContent}`)
});

// ─────────────────────────────────────────────────────────
// VERIFICAÇÃO: abra F12 → Console
// Se aparecer "null" em alguma linha → corrija a tarefa.
// ─────────────────────────────────────────────────────────
const verificacao = [catalogo, h2, seara, vigor, primeiro, ultimo, botao, destaque];
verificacao.forEach((el, i) => {
  if (!el) console.error('❌ Tarefa', i + 1, 'retornou null!');
  else console.log("haha")
});

// ══════════════════════════════════════════════════════════
// ✦ AULA 14 — (próxima aula: textContent, innerHTML)
// ══════════════════════════════════════════════════════════
// As tarefas da Aula 14 serão adicionadas aqui.

// ══════════════════════════════════════════════════════════
// AULA 14 — Manipulação de Conteúdo: textContent e innerHTML
// ══════════════════════════════════════════════════════════
// Este bloco é adicionado ao final do script.js existente.
// O código da Aula 13 (seletores) permanece acima, intacto.

console.log('--- Aula 14: textContent, innerText, innerHTML ---');

// TAREFA 01 — Leia o título via textContent
const tituloPainel = document.getElementById('titulo-painel');
console.log('Título:', tituloPainel.textContent);

// TAREFA 02 — Atualize o subtítulo via textContent
const subtitulo = document.getElementById('subtitulo-painel');
// PREENCHA_AQUI: subtitulo.textContent = '...'

// TAREFA 03 — Atualize o status-sistema via textContent
// + adicione a classe CSS 'online' ao elemento
const statusSistema = document.getElementById('status-sistema');
// PREENCHA_AQUI

// TAREFA 04 — Saudação: dado externo → textContent obrigatório
const nomeColaborador = 'Ana Lima'; // simulação de login
const saudacaoEl = document.getElementById('saudacao-colaborador');
// PREENCHA_AQUI: saudacaoEl.textContent = `Bem-vinda, ${nomeColaborador}! 👋`

// TAREFA 05 — textContent vs innerText
// Selecione #secao-saudacao e compare os dois no console
const secaoSaudacao = document.getElementById('secao-saudacao');
console.log('textContent:', /* PREENCHA_AQUI */ '');
console.log('innerText:  ', /* PREENCHA_AQUI */ '');

// TAREFA 06 — Métricas via textContent (4 valores)
const dadosDia = { tarefas: 12, reunioes: 3, mensagens: 7, produtividade: '94%' };
// PREENCHA_AQUI: 4 linhas, uma para cada métrica

// TAREFA 07 — Notificações via innerHTML
const notificacoes = [
  { tipo: 'alerta',  hora: '09:14', msg: 'Reunião de sprint em 15 minutos' },
  { tipo: 'info',    hora: '09:30', msg: 'Backup diário concluído com sucesso' },
  { tipo: 'sucesso', hora: '10:05', msg: 'Deploy em produção aprovado' },
  { tipo: 'alerta',  hora: '11:22', msg: 'Prazo de entrega: amanhã 18h' },
];
const listaNotificacoes = document.getElementById('lista-notificacoes');
// PREENCHA_AQUI: innerHTML com .map().join('')

// TAREFA 08 — Leia o innerHTML gerado (primeiros 100 chars)
// PREENCHA_AQUI: console.log(listaNotificacoes.innerHTML.slice(0,100))

// TAREFA 09 — Preços dos produtos via textContent
// PREENCHA_AQUI: 3 linhas, uma para cada produto

// TAREFA 10 — Regra de ouro: escreva nos comentários
// "Dado do usuário → textContent; HTML próprio → innerHTML"
console.log('Aula 14 carregada ✅');