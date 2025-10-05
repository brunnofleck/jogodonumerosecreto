let numerosJaSorteados = [];
let numeroLimite = 100;
let numeroSecreto = geradorSecreto();
let tentativasVezes = 1;

function mostrarNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
     if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.4; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function textoInicial() {
    mostrarNaTela('h1', 'Adivinhe o número secreto!');
    mostrarNaTela('p', 'Qual é o número secreto entre 1 e 100?');
}

textoInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto) {
        mostrarNaTela('h1', 'Parabéns!');
        let tentativasSinPlu = tentativasVezes > 1 ? 'tentativas' : 'tentativa';
        let tentativaMensagem = `Você acertou o número secreto com ${tentativasVezes} ${tentativasSinPlu}.`;
        mostrarNaTela('p', tentativaMensagem);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            mostrarNaTela('h1', 'Quase lá!');
            mostrarNaTela('p', 'O número secreto é menor');
        } else {
            mostrarNaTela('h1', 'Quase lá!');
            mostrarNaTela('p', 'O número secreto é maior');
        }
        tentativasVezes++;
        limparJogo();
    } 
}

function geradorSecreto() {
    let numeroEscolhido = parseInt(Math.random() * 100 + 1);
    let numerosDaLista = numerosJaSorteados.length;

    if (numerosDaLista == numeroLimite) {
        numerosJaSorteados = [];
    }
    if (numerosJaSorteados.includes(numeroEscolhido)) {
        return geradorSecreto();
    } else {
        numerosJaSorteados.push(numeroEscolhido);
        console.log(numerosJaSorteados);
        return numeroEscolhido;
    }
}

function limparJogo() {
    let chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    numeroSecreto = geradorSecreto();
    limparJogo();
    tentativasVezes = 1;
    textoInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}
