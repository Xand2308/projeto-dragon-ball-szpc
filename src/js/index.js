/*
O que precisamos fazer? - Quando clicar no botão do personagem na lista temos que marcar o botão como selecionado e mostrar o personagem correspondente.


    OBJETIVO 1 -Quando clicar no botão do personagem na lista, marcar o botão como selecionado.
        Passo 1 - Pegar os botões no JS para poder verificar quando o usuário clicar em cima de um deles.
        Passo 2 - Adicionar a classe "selecionado" no botão que o usuário clicou.
        Passo 3 - Verificar se já existe um botão selecionado, se sim devemos remover a seleção dele.
        
    OBJETIVO 2 - Quando clicar no botão do personagem  mostrar as informções do personagem.
        Passo 1 - Pegar os personagens no JS para poder mostrar ou esconder ele.
        Passo 2 - Adicionar a classe " selecionado" no personagem que o usuário selecionou.
        Passo 3 - Verificar se já exista um personagem selecionado, se sim, devemos remover a seleção dele.    
*/

// OBJETIVO 1 -Quando clicar no botão do personagem na lista, marcar o botão como selecionado.
// Passo 1 - Pegar os botões no JS para poder verificar quando o usuário clicar em cima de um deles.
const botoes = document.querySelectorAll(".botao");
const personagens = document.querySelectorAll(".personagem");

// Passo 2 - Adicionar a classe "selecionado" no botão que o usuário clicou.
botoes.forEach((botao, indice) => {
  botao.addEventListener("click", () => {
    // Passo 3 - Verificar se já existe um botão selecionado, se sim devemos remover a seleção dele.
    const botaoSelecionado = document.querySelector(".botao.selecionado");

    botao.classList.add("selecionado");

    botaoSelecionado.classList.remove("selecionado");

    const personagemSelecionado = document.querySelector(
      ".personagem.selecionado");

    personagemSelecionado.classList.remove("selecionado")
    personagens[indice].classList.add("selecionado");
  });
});

// OBJETIVO 2 - Quando clicar no botão do personagem  mostrar as informções do personagem.
//    Passo 1 - Pegar os personagens no JS para poder mostrar ou esconder ele.
