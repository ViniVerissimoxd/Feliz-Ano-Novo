// ==========================================
// 1. DATA DE INÍCIO DO NAMORO
// ==========================================

// IMPORTANTE:
// Troque a data abaixo pela data em que vocês começaram a namorar.
// Formato: ANO-MÊS-DIA e horário.
// Exemplo: 15 de junho de 2024, às 20h30:
// new Date("2024-06-15T20:30:00")

const DATA_INICIO = new Date("2026-03-28T12:05:00");


// ==========================================
// 2. INFORMAÇÕES DAS CINCO FOTOGRAFIAS
// ==========================================

// Depois, você poderá trocar os títulos e as mensagens.
// As imagens devem estar dentro da pasta "fotos".

const memorias = [

    {
        imagem: "fotos/file_00000000a730720e891289d83bd31b02~2.png",
        titulo: "O começo de tudo",
        mensagem: "Toda história tem um começo, e eu sou muito feliz por a nossa ter começado."
    },

    {
        imagem: "fotos/IMG-20260529-WA0028.jpg",
        titulo: "Um momento especial",
        mensagem: "Existem momentos simples que se tornam inesquecíveis quando estou com você."
    },

    {
        imagem: "fotos/20260815_171444.jpg",
        titulo: "Meu sorriso favorito",
        mensagem: "Seu sorriso é uma das coisas que eu nunca quero deixar de ver."
    },

    {
        imagem: "fotos/20261203_203513.jpg",
        titulo: "Minha melhor companhia",
        mensagem: "Minha pessoa preferida para passear ou experimentar coisas novas."
    },

    {
        imagem: "fotos/IMG-20261220-WA0033.jpg",
        titulo: "Meu lugar favorito",
        mensagem: "Não importa o lugar. Estando com você, sempre me sinto em casa."
    }

];


// ==========================================
// 3. CONTADOR DO NAMORO
// ==========================================

const elementoMeses = document.getElementById("meses");
const elementoDias = document.getElementById("dias");
const elementoHoras = document.getElementById("horas");
const elementoData = document.getElementById("data-inicio");

const formatarNumero = new Intl.NumberFormat("pt-BR");

function adicionarMeses(data, quantidade) {

    const resultado = new Date(data);
    const diaOriginal = resultado.getDate();

    resultado.setDate(1);
    resultado.setMonth(resultado.getMonth() + quantidade);

    // Evita problemas com meses que têm menos dias.
    const ultimoDia = new Date(
        resultado.getFullYear(),
        resultado.getMonth() + 1,
        0
    ).getDate();

    resultado.setDate(Math.min(diaOriginal, ultimoDia));

    return resultado;
}


function atualizarContador() {

    const agora = new Date();

    if (Number.isNaN(DATA_INICIO.getTime())) {
        elementoData.textContent = "Confira a data de início no script.js.";
        return;
    }

    if (agora < DATA_INICIO) {

        elementoMeses.textContent = "0";
        elementoDias.textContent = "0";
        elementoHoras.textContent = "0";

        elementoData.textContent =
            "A data de início está no futuro. Confira o calendário.";

        return;
    }

    const diferenca = agora - DATA_INICIO;

    const totalDias = Math.floor(
        diferenca / (1000 * 60 * 60 * 24)
    );

    const totalHoras = Math.floor(
        diferenca / (1000 * 60 * 60)
    );

    // Calcula os meses completos de namoro.
    let meses =
        (agora.getFullYear() - DATA_INICIO.getFullYear()) * 12 +
        (agora.getMonth() - DATA_INICIO.getMonth());

    if (adicionarMeses(DATA_INICIO, meses) > agora) {
        meses--;
    }

    elementoMeses.textContent = formatarNumero.format(meses);
    elementoDias.textContent = formatarNumero.format(totalDias);
    elementoHoras.textContent = formatarNumero.format(totalHoras);

    const dataBonita = DATA_INICIO.toLocaleDateString("pt-BR", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    elementoData.textContent = `Nossa história começou em ${dataBonita}. ♡`;
}


// Atualiza o contador a cada segundo.
atualizarContador();
setInterval(atualizarContador, 1000);


// ==========================================
// 4. MÚSICA
// ==========================================

const musica = document.getElementById("musica");
const botaoMusica = document.getElementById("botao-musica");
const textoMusica = document.getElementById("texto-musica");
const iconeMusica = document.getElementById("icone-musica");
const avisoMusica = document.getElementById("aviso-musica");

botaoMusica.addEventListener("click", async () => {

    if (musica.paused) {

        try {

            await musica.play();

            textoMusica.textContent = "Pausar nossa música";
            iconeMusica.textContent = "Ⅱ";
            avisoMusica.textContent = "Nossa música está tocando. ♡";

            botaoMusica.setAttribute("aria-pressed", "true");

        } catch (erro) {

            avisoMusica.textContent =
                "Adicione o arquivo musica.mp3 ao repositório para ouvir a música.";

        }

    } else {

        musica.pause();

        textoMusica.textContent = "Tocar nossa música";
        iconeMusica.textContent = "♫";
        avisoMusica.textContent = "Uma música para acompanhar nossa história.";

        botaoMusica.setAttribute("aria-pressed", "false");

    }

});


// ==========================================
// 5. CARREGAMENTO DAS FOTOGRAFIAS
// ==========================================

document.querySelectorAll(".polaroid").forEach((botao) => {

    // Identifica qual fotografia pertence a esta moldura.
    const indice = Number(botao.dataset.foto);

    // Busca as informações da fotografia no array memorias.
    const memoria = memorias[indice];

    // Encontra a imagem dentro da moldura Polaroid.
    const imagem = botao.querySelector(".area-foto img");

    // Verifica se os elementos existem.
    if (!memoria || !imagem) return;

    // Coloca o caminho correto da fotografia.
    imagem.src = memoria.imagem;

    // Define o texto alternativo.
    imagem.alt = memoria.titulo;

    // Quando a imagem carregar corretamente:
    imagem.addEventListener("load", () => {

        imagem.parentElement.classList.add("tem-foto");

    });

    // Se houver erro ao carregar:
    imagem.addEventListener("error", () => {

        imagem.style.display = "none";

    });

});


// ==========================================
// 6. ABRIR AS FOTOGRAFIAS
// ==========================================

const modal = document.getElementById("modal-foto");
const imagemModal = document.getElementById("imagem-modal");
const tituloModal = document.getElementById("titulo-modal");
const mensagemModal = document.getElementById("mensagem-modal");
const botaoFechar = document.getElementById("fechar-modal");

let ultimoBotaoClicado = null;


document.querySelectorAll(".polaroid").forEach((botao) => {

    botao.addEventListener("click", () => {

        const indice = Number(botao.dataset.foto);
        const memoria = memorias[indice];

        if (!memoria) return;

        ultimoBotaoClicado = botao;

        tituloModal.textContent = memoria.titulo;
        mensagemModal.textContent = memoria.mensagem;

        imagemModal.hidden = true;
        imagemModal.alt = memoria.titulo;

        imagemModal.onload = () => {
            imagemModal.hidden = false;
        };

        imagemModal.onerror = () => {
            imagemModal.hidden = true;
        };

        imagemModal.src = memoria.imagem;

        modal.hidden = false;
        document.body.style.overflow = "hidden";

        botaoFechar.focus();

    });

});


// ==========================================
// 7. FECHAR A JANELA DAS FOTOS
// ==========================================

function fecharModal() {

    modal.hidden = true;
    document.body.style.overflow = "";

    imagemModal.removeAttribute("src");

    if (ultimoBotaoClicado) {
        ultimoBotaoClicado.focus();
    }

}


botaoFechar.addEventListener("click", fecharModal);


document.querySelectorAll("[data-fechar-modal]").forEach((elemento) => {

    elemento.addEventListener("click", fecharModal);

});


document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape" && !modal.hidden) {
        fecharModal();
    }

});


// ==========================================
// 8. LUZINHAS NO FUNDO
// ==========================================

const fundoLuzes = document.getElementById("luzes-fundo");

for (let i = 0; i < 28; i++) {

    const luz = document.createElement("span");

    luz.classList.add("luz");
    luz.textContent = "✦";

    luz.style.left = `${Math.random() * 100}%`;
    luz.style.top = `${Math.random() * 100}%`;

    luz.style.fontSize = `${7 + Math.random() * 10}px`;
    luz.style.animationDelay = `${Math.random() * 4}s`;
    luz.style.animationDuration = `${2 + Math.random() * 3}s`;

    fundoLuzes.appendChild(luz);

}
