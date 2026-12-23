
// ==========================================
// 1. DATA DE INÍCIO DO NAMORO
// ==========================================

const DATA_INICIO = new Date("2026-03-28T12:05:00");


// ==========================================
// 2. CINCO LEMBRANÇAS
// ==========================================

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

    if (agora < DATA_INICIO) {
        elementoMeses.textContent = "0";
        elementoDias.textContent = "0";
        elementoHoras.textContent = "0";
        elementoData.textContent = "Nossa história está prestes a começar.";
        return;
    }

    const totalDias = Math.floor(
        (agora - DATA_INICIO) / (1000 * 60 * 60 * 24)
    );

    const totalHoras = Math.floor(
        (agora - DATA_INICIO) / (1000 * 60 * 60)
    );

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

    elementoData.textContent =
        `Nossa história começou em ${dataBonita}. ♡`;
}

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
                "Não foi possível tocar a música. Confira o arquivo musica.mp3.";

        }

    } else {

        musica.pause();

        textoMusica.textContent = "Tocar nossa música";
        iconeMusica.textContent = "♫";
        avisoMusica.textContent =
            "Uma música para acompanhar nossa história. ♡";

        botaoMusica.setAttribute("aria-pressed", "false");

    }

});


// ==========================================
// 5. CARREGAMENTO DAS FOTOGRAFIAS
// ==========================================

document.querySelectorAll(".planeta").forEach((planeta) => {

    const indice = Number(planeta.dataset.foto);
    const memoria = memorias[indice];
    const imagem = planeta.querySelector("img");

    if (!memoria || !imagem) return;

    imagem.src = memoria.imagem;
    imagem.alt = memoria.titulo;

    imagem.addEventListener("error", () => {
        console.error("Não foi possível carregar:", memoria.imagem);
    });

});


// ==========================================
// 6. JANELA DAS FOTOGRAFIAS
// ==========================================

const modal = document.getElementById("modal-foto");
const imagemModal = document.getElementById("imagem-modal");
const tituloModal = document.getElementById("titulo-modal");
const mensagemModal = document.getElementById("mensagem-modal");
const botaoFechar = document.getElementById("fechar-modal");

let ultimoBotaoClicado = null;

document.querySelectorAll(".planeta").forEach((botao) => {

    botao.addEventListener("click", () => {

        const indice = Number(botao.dataset.foto);
        const memoria = memorias[indice];

        if (!memoria) return;

        ultimoBotaoClicado = botao;

        tituloModal.textContent = memoria.titulo;
        mensagemModal.textContent = memoria.mensagem;

        imagemModal.hidden = true;
        imagemModal.src = memoria.imagem;
        imagemModal.alt = memoria.titulo;

        imagemModal.onload = () => {
            imagemModal.hidden = false;
        };

        imagemModal.onerror = () => {
            imagemModal.hidden = true;
        };

        modal.hidden = false;
        document.body.style.overflow = "hidden";

        botaoFechar.focus();

    });

});


// ==========================================
// 7. FECHAR A JANELA DAS FOTOGRAFIAS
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

modal.addEventListener("click", (evento) => {

    if (evento.target === modal) {
        fecharModal();
    }

});

document.addEventListener("keydown", (evento) => {

    if (evento.key === "Escape" && !modal.hidden) {
        fecharModal();
    }

});


// ==========================================
// 8. ESTRELAS DO UNIVERSO
// ==========================================

const fundoEstrelas = document.getElementById("estrelas");

for (let i = 0; i < 90; i++) {

    const estrela = document.createElement("span");

    estrela.classList.add("estrelinha");
    estrela.textContent = Math.random() > 0.5 ? "✦" : "·";

    estrela.style.left = `${Math.random() * 100}%`;
    estrela.style.top = `${Math.random() * 100}%`;

    estrela.style.fontSize =
        `${5 + Math.random() * 12}px`;

    estrela.style.animationDelay =
        `${Math.random() * 4}s`;

    estrela.style.animationDuration =
        `${2 + Math.random() * 4}s`;

    fundoEstrelas.appendChild(estrela);

}
