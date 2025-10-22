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
        return "\uD83C\uDF89 Parab\u00E9ns! Voc\u00EA acertou em ".concat(estado.tentativas, " tentativas!");
    }
    else if (palpite < estado.numeroSecreto) {
        return "Muito baixo! Tente um n\u00FAmero maior. (Tentativa ".concat(estado.tentativas, ")");
    }
    else {
        return "Muito alto! Tente um n\u00FAmero menor. (Tentativa ".concat(estado.tentativas, ")");
    }
}
// Inicializar o jogo 
function inicializarJogo() {
    var estado = {
        numeroSecreto: gerarNumeroSecreto(),
        tentativas: 0,
        jogoAtivo: true
    };
    console.log("N\u00FAmero secreto gerado: ".concat(estado.numeroSecreto));
    return estado;
}
// Configuração de eventos 
document.addEventListener('DOMContentLoaded', function () {
    var input = document.getElementById('palpiteInput');
    var tentarBtn = document.getElementById('tentarBtn');
    var feedback = document.getElementById('feedback');
    var reiniciarBtn = document.getElementById('reiniciarBtn');
    var estado = inicializarJogo();
    // Evento de clique no botão "Tentar"
    tentarBtn.addEventListener('click', function () {
        if (!estado.jogoAtivo)
            return;
        var palpiteStr = input.value.trim();
        if (!palpiteStr || isNaN(Number(palpiteStr))) {
            feedback.textContent = 'Digite um número válido entre 1 e 100!';
            feedback.className = 'feedback erro';
            return;
        }
        var palpite = Number(palpiteStr);
        var mensagem = processarPalpite(palpite, estado);
        // Atualiza feedback com classe CSS dinâmica
        feedback.textContent = mensagem;
        feedback.className = estado.jogoAtivo ? 'feedback info' : 'feedback sucesso';
        input.value = '';
        input.focus();
    });
    // Evento de clique no botão "Novo Jogo"
    reiniciarBtn.addEventListener('click', function () {
        estado = inicializarJogo();
        feedback.textContent = 'Novo jogo iniciado! Tente adivinhar.';
        feedback.className = 'feedback info';
        input.value = '';
        input.focus();
    });
    // Enter no input para tentar
    input.addEventListener('keypress', function (e) {
        if (e.key === 'Enter')
            tentarBtn.click();
    });
});
