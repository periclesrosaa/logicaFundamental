"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Função para gerar número aleatório
function gerarNumeroSecreto() {
    return Math.floor(Math.random() * 100) + 1;
}
// Função principal para processar palpite
function processarPalpite(palpite, estado) {
    estado.tentativas++;
    // Lógica condicional
    if (palpite === estado.numeroSecreto) {
        estado.jogoAtivo = false;
        return `🎉 Parabéns! Você acertou em ${estado.tentativas} tentativas!`;
    }
    else if (palpite < estado.numeroSecreto) {
        return `Muito baixo! Tente um número maior. (Tentativa ${estado.tentativas})`;
    }
    else {
        return `Muito alto! Tente um número menor. (Tentativa ${estado.tentativas})`;
    }
}
// Inicializar o jogo 
function inicializarJogo() {
    const estado = {
        numeroSecreto: gerarNumeroSecreto(),
        tentativas: 0,
        jogoAtivo: true
    };
    console.log(`Número secreto gerado: ${estado.numeroSecreto}`);
    return estado;
}
// Configuração de eventos 
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('palpiteInput');
    const tentarBtn = document.getElementById('tentarBtn');
    const feedback = document.getElementById('feedback');
    const reiniciarBtn = document.getElementById('reiniciarBtn');
    let estado = inicializarJogo();
    // Evento de clique no botão "Tentar"
    tentarBtn.addEventListener('click', () => {
        if (!estado.jogoAtivo)
            return;
        const palpiteStr = input.value.trim();
        if (!palpiteStr || isNaN(Number(palpiteStr))) {
            feedback.textContent = 'Digite um número válido entre 1 e 100!';
            feedback.className = 'feedback erro';
            return;
        }
        const palpite = Number(palpiteStr);
        const mensagem = processarPalpite(palpite, estado);
        // Atualiza feedback com classe CSS dinâmica
        feedback.textContent = mensagem;
        feedback.className = estado.jogoAtivo ? 'feedback info' : 'feedback sucesso';
        input.value = '';
        input.focus();
    });
    // Evento de clique no botão "Novo Jogo"
    reiniciarBtn.addEventListener('click', () => {
        estado = inicializarJogo();
        feedback.textContent = 'Novo jogo iniciado! Tente adivinhar.';
        feedback.className = 'feedback info';
        input.value = '';
        input.focus();
    });
    // Enter no input para tentar
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter')
            tentarBtn.click();
    });
});
//# sourceMappingURL=index.js.map