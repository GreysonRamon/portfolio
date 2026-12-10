// ==========================================================================
// PORTFÓLIO — GREYSON RAMON DE ABREU SILVA
// --------------------------------------------------------------------------
// Este arquivo cuida do comportamento da página (JavaScript):
// 1. Efeito de digitação no título (máquina de escrever).
// 2. Abrir/fechar o menu no celular.
// 3. Colocar o ano atual no rodapé.
//
// O conteúdo (textos, links) fica no index.html e a aparência
// (cores, tamanhos) fica no assets/css/style.css.
// ==========================================================================

// --------------------------------------------------------------------------
// 1. EFEITO DE DIGITAÇÃO
// --------------------------------------------------------------------------
// Ideia herdada do modelo original: escrever uma frase letra por letra,
// como uma máquina de escrever. Aqui a melhoria é girar entre 3 frases
// (uma de cada vez), apagando e escrevendo a próxima.

// Frases que aparecem no título, uma de cada vez.
var frases = [
    "Suporte de TI & Helpdesk",
    "Hardware e Redes",
    "Desenvolvimento Web"
];

var elementoTexto = document.querySelector("#texto-digitado");
var fraseAtual = 0;   // qual frase da lista está sendo mostrada
var letraAtual = 0;   // quantas letras dessa frase já foram escritas
var apagando = false; // false = escrevendo; true = apagando a frase

function digitar() {
    var frase = frases[fraseAtual];

    if (!apagando) {
        // Escrevendo: mostra a frase até a letra atual e avança uma letra.
        letraAtual++;
        elementoTexto.textContent = frase.slice(0, letraAtual);

        // Frase completa? Espera um pouco e começa a apagar.
        if (letraAtual === frase.length) {
            apagando = true;
            setTimeout(digitar, 1800); // pausa de 1,8s com a frase completa
            return;
        }
        setTimeout(digitar, 90); // velocidade da digitação (90ms por letra)
    } else {
        // Apagando: tira uma letra por vez.
        letraAtual--;
        elementoTexto.textContent = frase.slice(0, letraAtual);

        // Frase apagada? Passa para a próxima frase da lista.
        if (letraAtual === 0) {
            apagando = false;
            fraseAtual = (fraseAtual + 1) % frases.length; // volta à 1ª no fim
            setTimeout(digitar, 400); // pequena pausa antes da próxima
            return;
        }
        setTimeout(digitar, 40); // apagar é mais rápido que escrever
    }
}

// Começa o efeito quando a página carrega (só se o elemento existir).
if (elementoTexto) {
    digitar();
}

// --------------------------------------------------------------------------
// 2. MENU NO CELULAR (abrir / fechar)
// --------------------------------------------------------------------------
// O botão com as três barrinhas só aparece em tela pequena (ver o CSS).
// Ao clicar, ele liga/desliga a classe "aberto" no menu, que mostra
// ou esconde a lista de links.
var botaoMenu = document.querySelector("#menu-botao");
var menu = document.querySelector("#menu");

if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", function () {
        var aberto = menu.classList.toggle("aberto");
        // Avisa leitores de tela se o menu está aberto ou fechado.
        botaoMenu.setAttribute("aria-expanded", aberto ? "true" : "false");
    });

    // Ao clicar num link do menu, fecha o menu (só faz diferença no celular).
    var linksMenu = menu.querySelectorAll("a");
    linksMenu.forEach(function (link) {
        link.addEventListener("click", function () {
            menu.classList.remove("aberto");
            botaoMenu.setAttribute("aria-expanded", "false");
        });
    });
}

// --------------------------------------------------------------------------
// 3. ANO ATUAL NO RODAPÉ
// --------------------------------------------------------------------------
// Troca o ano escrito no rodapé pelo ano de hoje, para não ficar
// desatualizado (ex.: 2026 vira 2027 sozinho no ano que vem).
var elementoAno = document.querySelector("#ano");
if (elementoAno) {
    elementoAno.textContent = new Date().getFullYear();
}
