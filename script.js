@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap');

:root {
    --verde-escuro: #10251d;
    --verde: #1b4935;
    --verde-claro: #286345;
    --dourado: #e9cd87;
    --branco: #fff9ed;
    --rosa: #eaa4a0;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    background: var(--verde-escuro);
    color: var(--branco);
    font-family: 'DM Sans', sans-serif;
    overflow-x: hidden;
}

/* FUNDO */

.luzes-fundo {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    overflow: hidden;
}

.luz {
    position: absolute;
    color: var(--dourado);
    opacity: 0.55;
    animation: piscar 3s infinite ease-in-out;
}

@keyframes piscar {
    0%, 100% {
        opacity: 0.2;
        transform: scale(0.8);
    }

    50% {
        opacity: 0.9;
        transform: scale(1.2);
    }
}


/* PRIMEIRA TELA */

.hero {
    min-height: 100vh;
    padding: 65px 24px 35px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    position: relative;
    z-index: 1;

    background:
        radial-gradient(
            ellipse at center,
            rgba(44, 100, 68, 0.35),
            transparent 65%
        );
}

.pequeno-titulo,
.etiqueta {
    color: var(--dourado);
    letter-spacing: 4px;
    font-size: 10px;
    font-weight: 700;
}

.hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(38px, 10vw, 57px);
    line-height: 1.15;
    font-weight: 500;
    margin: 25px 0 20px;
}

.hero h1 span {
    color: var(--rosa);
}

.subtitulo {
    max-width: 320px;
    color: #d3ded5;
    line-height: 1.8;
    font-size: 14px;
}

.botao-musica {
    margin-top: 35px;
    padding: 15px 25px;
    border: 1px solid var(--dourado);
    border-radius: 40px;
    background: rgba(255, 255, 255, 0.06);
    color: var(--branco);
    font-family: inherit;
    font-size: 14px;
    cursor: pointer;
    transition: 0.3s;
}

.botao-musica:hover {
    background: rgba(233, 205, 135, 0.15);
    transform: scale(1.04);
}

#icone-musica {
    color: var(--dourado);
    font-size: 20px;
    margin-right: 8px;
}

.aviso-musica {
    font-size: 11px;
    color: #9eb2a3;
    margin-top: 12px;
}

.seta-descer {
    position: absolute;
    bottom: 30px;
    color: var(--dourado);
    text-decoration: none;
    font-size: 28px;
    animation: descer 1.5s infinite;
}

@keyframes descer {
    0%, 100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(9px);
    }
}


/* SEÇÕES */

.secao {
    position: relative;
    z-index: 1;
    padding: 85px 24px;
    text-align: center;
}

.secao h2 {
    font-family: 'Playfair Display', serif;
    font-weight: 500;
    font-size: 32px;
    line-height: 1.3;
    margin: 20px 0;
}

.texto-intro {
    color: #cbd8ce;
    max-width: 310px;
    margin: 0 auto;
    font-size: 13px;
    line-height: 1.8;
}


/* CONTADOR */

.contador-secao {
    background: rgba(255, 255, 255, 0.025);
}

.contador {
    display: flex;
    justify-content: center;
    gap: 10px;
    max-width: 390px;
    margin: 40px auto 25px;
}

.contador-item {
    flex: 1;
    min-width: 0;
    padding: 22px 5px;
    border: 1px solid rgba(233, 205, 135, 0.35);
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.045);
    display: flex;
    flex-direction: column;
    align-items: center;
}

.contador-item strong {
    color: var(--dourado);
    font-family: 'Playfair Display', serif;
    font-size: clamp(25px, 7vw, 37px);
    font-weight: 500;
}

.contador-item span {
    color: #cbd8ce;
    margin-top: 8px;
    font-size: 10px;
}

.data-inicio {
    font-size: 11px;
    color: #9eb2a3;
}


/* DECLARAÇÃO */

.declaracao {
    background:
        linear-gradient(
            180deg,
            rgba(30, 77, 53, 0.15),
            rgba(30, 77, 53, 0.35)
        );
}

.linha-decorativa {
    font-size: 28px;
    color: var(--dourado);
    margin-bottom: 22px;
}

.mensagem-principal {
    color: #dce6dd;
    font-size: 14px;
    line-height: 2;
    max-width: 350px;
    margin: 25px auto;
}

.assinatura {
    font-family: 'Playfair Display', serif;
    color: var(--dourado);
    font-style: italic;
    font-size: 20px;
    margin-top: 32px;
}


/* TRANSIÇÃO */

.transicao {
    padding-top: 70px;
    padding-bottom: 85px;
}

.transicao p:not(.etiqueta) {
    color: #cbd8ce;
    font-size: 13px;
    line-height: 1.8;
}

.coracao {
    font-size: 42px;
    color: var(--rosa);
    margin-top: 30px;
}


/* ÁRVORE */

.arvore-secao {
    padding-top: 80px;
    padding-bottom: 70px;
    overflow: hidden;
    background:
        radial-gradient(
            ellipse at center,
            rgba(43, 105, 67, 0.24),
            transparent 70%
        );
}

.instrucao-fotos {
    color: #cbd8ce;
    font-size: 12px;
    line-height: 1.7;
    margin: 0 auto 30px;
    max-width: 280px;
}

.arvore {
    width: min(100%, 390px);
    height: 565px;
    position: relative;
    margin: 0 auto;
}

/* FOLHAGEM DA ÁRVORE */

.folhagem {
    position: absolute;
    width: 100%;
    height: 530px;
    top: 15px;
    left: 0;

    clip-path: polygon(
        50% 0,
        98% 100%,
        2% 100%
    );

    background:
        radial-gradient(circle at 35% 18%, #f5d98a 0 2px, transparent 4px),
        radial-gradient(circle at 69% 29%, #f5d98a 0 2px, transparent 4px),
        radial-gradient(circle at 43% 40%, #f5d98a 0 2px, transparent 4px),
        radial-gradient(circle at 77% 58%, #f5d98a 0 2px, transparent 4px),
        radial-gradient(circle at 24% 68%, #f5d98a 0 2px, transparent 4px),
        radial-gradient(circle at 59% 80%, #f5d98a 0 2px, transparent 4px),
        linear-gradient(
            125deg,
            #286b47,
            #17452f 55%,
            #103824
        );

    filter: drop-shadow(0 12px 15px rgba(0, 0, 0, 0.3));
}

.estrela {
    position: absolute;
    z-index: 3;
    top: -2px;
    left: 50%;
    transform: translateX(-50%);
    color: #ffe5a1;
    font-size: 43px;
    text-shadow: 0 0 18px #f1c96b;
}

.tronco {
    position: absolute;
    background: #815239;
    width: 43px;
    height: 49px;
    bottom: 0;
    left: calc(50% - 21px);
    border-radius: 3px;
}


/* POLAROIDES */

.polaroid {
    position: absolute;
    z-index: 4;

    width: clamp(96px, 29vw, 124px);
    height: 145px;

    padding: 7px 7px 0;
    border: none;
    border-radius: 2px;

    background: #fffaf0;
    box-shadow: 0 7px 17px rgba(0, 0, 0, 0.4);

    cursor: pointer;
    transition: transform 0.3s, box-shadow 0.3s;
}

.polaroid:hover,
.polaroid:focus-visible {
    z-index: 8;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.55);
}

.foto-1 {
    top: 25px;
    left: 50%;
    transform: translateX(-50%) rotate(-4deg);
}

.foto-1:hover,
.foto-1:focus-visible {
    transform: translateX(-50%) rotate(0deg) scale(1.06);
}

.foto-2 {
    top: 200px;
    left: 1%;
    transform: rotate(-7deg);
}

.foto-2:hover,
.foto-2:focus-visible {
    transform: rotate(0deg) scale(1.06);
}

.foto-3 {
    top: 200px;
    right: 1%;
    transform: rotate(7deg);
}

.foto-3:hover,
.foto-3:focus-visible {
    transform: rotate(0deg) scale(1.06);
}

.foto-4 {
    top: 375px;
    left: 21%;
    transform: rotate(5deg);
}

.foto-4:hover,
.foto-4:focus-visible {
    transform: rotate(0deg) scale(1.06);
}

.foto-5 {
    top: 375px;
    right: 21%;
    transform: rotate(-5deg);
}

.foto-5:hover,
.foto-5:focus-visible {
    transform: rotate(0deg) scale(1.06);
}


/* ÁREA DA FOTO */

.area-foto {
    position: relative;
    display: block;
    width: 100%;
    height: 103px;
    overflow: hidden;
    background:
        linear-gradient(135deg, #e4decf, #c9d7cb);
}

.area-foto img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.placeholder {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #aa7a62;
    font-family: 'Playfair Display', serif;
    font-size: 38px;
    pointer-events: none;
}

/* Quando a foto existir, escondemos o coração de espaço vazio. */
.area-foto.tem-foto .placeholder {
    display: none;
}

.legenda-foto {
    display: block;
    color: #756b5e;
    font-family: 'Playfair Display', serif;
    font-size: 12px;
    padding-top: 8px;
}

.frase-final {
    color: var(--dourado);
    font-family: 'Playfair Display', serif;
    font-size: 19px;
    font-style: italic;
    margin-top: 28px;
}


/* MODAL DAS FOTOS */

.modal {
    position: fixed;
    z-index: 20;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 22px;
}

.modal[hidden] {
    display: none;
}

.modal-fundo {
    position: absolute;
    inset: 0;
    background: rgba(3, 12, 8, 0.88);
    backdrop-filter: blur(6px);
}

.modal-conteudo {
    position: relative;
    z-index: 2;
    width: min(100%, 370px);
    max-height: 90vh;
    overflow-y: auto;
    padding: 28px 23px;
    background: #fdf8ed;
    color: #24392b;
    border-radius: 9px;
    text-align: center;
    animation: aparecer 0.3s ease;
}

@keyframes aparecer {
    from {
        opacity: 0;
        transform: translateY(20px) scale(0.96);
    }

    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

.fechar-modal {
    position: absolute;
    top: 8px;
    right: 13px;
    border: none;
    background: transparent;
    color: #536454;
    font-size: 29px;
    cursor: pointer;
}

.modal-conteudo img {
    display: block;
    width: 100%;
    max-height: 300px;
    object-fit: contain;
    margin-bottom: 22px;
    border-radius: 3px;
}

.modal-conteudo img[hidden] {
    display: none;
}

.modal-etiqueta {
    color: #997a42;
    font-weight: 700;
    font-size: 9px;
    letter-spacing: 3px;
}

.modal-conteudo h2 {
    font-family: 'Playfair Display', serif;
    font-size: 26px;
    margin: 13px 0;
    font-weight: 500;
}

#mensagem-modal {
    color: #536454;
    font-size: 14px;
    line-height: 1.8;
    white-space: pre-line;
}


/* RODAPÉ */

footer {
    position: relative;
    z-index: 1;
    color: #8fa99a;
    text-align: center;
    font-size: 11px;
    padding: 30px 15px;
    border-top: 1px solid rgba(233, 205, 135, 0.12);
}


/* CELULARES PEQUENOS */

@media (max-width: 350px) {

    .secao {
        padding-left: 15px;
        padding-right: 15px;
    }

    .contador {
        gap: 6px;
    }

    .contador-item {
        padding: 17px 3px;
    }

    .polaroid {
        width: 94px;
        height: 137px;
    }

    .area-foto {
        height: 95px;
    }
}


/* ACESSIBILIDADE */

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        scroll-behavior: auto !important;
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}
