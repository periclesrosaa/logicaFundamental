// Interface para tipar o estado do jogo
interface JogoEstado {
    numeroSecreto: number;
    tentativas: number;
    jogoAtivo: boolean;
}

// Função para gerar número aleatório
function gerarNumeroSecreto(): number {
    return Math.floor(Math.random() * 100) + 1; 
}

// Função principal para processar palpite
function processarPalpite(palpite: number, estado: JogoEstado): string {
    estado.tentativas++;

    // Lógica condicional
    if (palpite === estado.numeroSecreto) {
        estado.jogoAtivo = false;
        return `🎉 Parabéns! Você acertou em ${estado.tentativas} tentativas!`;
    } else if (palpite < estado.numeroSecreto) {
        return `Muito baixo! Tente um número maior. (Tentativa ${estado.tentativas})`;
    } else {
        return `Muito alto! Tente um número menor. (Tentativa ${estado.tentativas})`;
    }
}

// Inicializar o jogo 
function inicializarJogo(): JogoEstado {
    const estado: JogoEstado = {
        numeroSecreto: gerarNumeroSecreto(),
        tentativas: 0,
        jogoAtivo: true
    };
    console.log(`Número secreto gerado: ${estado.numeroSecreto}`);
    return estado;
}

// Configuração de eventos 
document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('palpiteInput') as HTMLInputElement;
    const tentarBtn = document.getElementById('tentarBtn') as HTMLButtonElement;
    const feedback = document.getElementById('feedback') as HTMLDivElement;
    const reiniciarBtn = document.getElementById('reiniciarBtn') as HTMLButtonElement;

    let estado: JogoEstado = inicializarJogo();

    // Evento de clique no botão "Tentar"
    tentarBtn.addEventListener('click', () => {
        if (!estado.jogoAtivo) return; 

        const palpiteStr = input.value.trim(); 
        if (!palpiteStr || isNaN(Number(palpiteStr))) {
            feedback.textContent = 'Digite um número válido entre 1 e 100!';
            feedback.className = 'feedback erro'; 
            return;
        }

        const palpite: number = Number(palpiteStr);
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
        if (e.key === 'Enter') tentarBtn.click();
    });
});