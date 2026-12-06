/* =========================================
   FOTO (aceita .jpeg, .jpg, .png ou .webp)
========================================= */

const foto = document.querySelector(".portrait img");

if (foto) {

    const formatos = ["jpg", "png", "webp", "JPG", "JPEG", "PNG"];
    let tentativa = 0;

    foto.addEventListener("error", () => {

        if (tentativa < formatos.length) {

            foto.src = `images/foto-elaine.${formatos[tentativa++]}`;

        }

    });

}


/* =========================================
   CURSOR
========================================= */

const cursor = document.querySelector(".cursor");
const follower = document.querySelector(".cursor-follower");

document.addEventListener("mousemove", (event) => {

    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;

    follower.style.left = `${event.clientX}px`;
    follower.style.top = `${event.clientY}px`;

});

/* o círculo cresce quando passa por cima de algo clicável */

document
    .querySelectorAll("a, button, .project-card, .tech-card, .news-card")
    .forEach((item) => {

        item.addEventListener("mouseenter", () => follower.classList.add("hover"));
        item.addEventListener("mouseleave", () => follower.classList.remove("hover"));

    });


/* =========================================
   "ELAINE SILVA" SENDO ESCRITO
   (separa o nome em letras para animar uma a uma)
========================================= */

const nome = document.querySelector(".hero h1 .name");

if (nome) {

    const texto = nome.textContent.trim();

    nome.setAttribute("aria-label", texto);
    nome.textContent = "";

    let indice = 0;

    texto.split(" ").forEach((palavra, posicao, lista) => {

        const bloco = document.createElement("span");
        bloco.className = "word";
        bloco.setAttribute("aria-hidden", "true");

        [...palavra].forEach((letra) => {

            const item = document.createElement("span");
            item.className = "letter";
            item.textContent = letra;
            item.style.setProperty("--i", indice++);

            bloco.appendChild(item);

        });

        nome.appendChild(bloco);

        if (posicao < lista.length - 1) {

            nome.appendChild(document.createTextNode(" "));
            indice++;

        }

    });

    nome.style.setProperty("--n", indice);

}


/* =========================================
   BRILHOS FLUTUANDO NO INÍCIO
========================================= */

const hero = document.querySelector(".hero");

if (hero) {

    for (let i = 0; i < 24; i++) {

        const brilho = document.createElement("i");
        const tamanho = 2 + Math.random() * 3;

        brilho.className = "spark";
        brilho.style.left = `${Math.random() * 100}%`;
        brilho.style.top = `${5 + Math.random() * 70}%`;
        brilho.style.width = `${tamanho}px`;
        brilho.style.height = `${tamanho}px`;
        brilho.style.setProperty("--t", `${5 + Math.random() * 5}s`);
        brilho.style.setProperty("--dl", `${Math.random() * 6}s`);
        brilho.style.setProperty("--dx", `${-25 + Math.random() * 50}px`);

        hero.appendChild(brilho);

    }

}


/* =========================================
   APARECER AOS POUCOS AO ROLAR A PÁGINA

   Cada linha abaixo diz: [o que aparece, tipo de efeito, intervalo em ms].
   Tipos: up (sobe), left, right, zoom, pop, fade, frame, bloom
========================================= */

const efeitos = [

    /* SOBRE MIM */
    [".about-text .section-label", "fade"],
    [".about-text h2", "left"],
    [".about-text h3", "up"],
    [".about-text > p:not(.section-label)", "up"],
    [".about-text .ghost-button", "zoom"],
    [".values > div", "pop", 90],
    [".portrait-frame", "frame"],
    [".sunflower", "bloom"],

    /* PROJETOS */
    [".section-heading > .section-label", "fade"],
    [".section-heading h2", "left"],
    [".section-heading > span", "up"],

    [".carousel", "up"],

    /* DESTAQUES */
    [".news-heading .section-label", "fade"],
    [".news-heading h2", "up"],
    [".news-heading span", "up"],
    [".news-carousel", "up"],

    /* TECNOLOGIAS */
    [".tech-text .section-label", "fade"],
    [".tech-text h2", "left"],
    [".tech-text p:not(.section-label)", "up"],
    [".tech-card", "pop", 80],
    [".handwritten", "fade"],

    /* TRAJETÓRIA */
    [".timeline-title .section-label", "fade"],
    [".timeline-title h2", "left"],

    /* CONTATO */
    [".contact-content .section-label", "fade"],
    [".contact-content h2", "left"],
    [".contact-content p:not(.section-label)", "up"],
    [".contact-content .main-button", "zoom"],
    [".contact-links a", "right", 160],

    /* RODAPÉ */
    [".footer-art h2", "up"],
    [".footer-art p", "up"],
    [".footer-heart", "pop"],
    [".footer-bottom", "fade"]

];

/* elementos que "abrem" em sequência: um card e o que tem dentro dele */

const cartoes = [

    {
        seletor: ".timeline-item",
        efeito: "left",
        passo: 380,
        dentro: [
            [".timeline-dot", "pop"],
            [".timeline-date", "fade"],
            ["h3", "up"],
            ["p", "up"]
        ]
    }

];

const filhos = new Map();
const alvos = [];

function preparar(elemento, tipo, passo) {

    elemento.classList.add("rv");
    elemento.dataset.rv = tipo;

    if (passo) {

        elemento.dataset.passo = passo;

    }

    alvos.push(elemento);

}

efeitos.forEach(([seletor, tipo, passo]) => {

    document.querySelectorAll(seletor).forEach((el) => preparar(el, tipo, passo));

});

cartoes.forEach((grupo) => {

    document.querySelectorAll(grupo.seletor).forEach((cartao) => {

        preparar(cartao, grupo.efeito, grupo.passo);

        const lista = [];

        grupo.dentro.forEach(([seletor, tipo]) => {

            cartao.querySelectorAll(seletor).forEach((el) => {

                el.classList.add("rv");
                el.dataset.rv = tipo;
                lista.push(el);

            });

        });

        filhos.set(cartao, lista);

    });

});

function mostrar(elemento, atraso) {

    elemento.style.setProperty("--d", `${atraso}ms`);
    elemento.classList.add("rv-in");

    const dentro = filhos.get(elemento);

    if (dentro) {

        dentro.forEach((item, posicao) => {

            mostrar(item, atraso + 350 + posicao * 110);

        });

    }

}

const observador = new IntersectionObserver(

    (entradas) => {

        /* quem entra junto aparece em fila, um depois do outro */

        let atraso = 0;

        entradas
            .filter((entrada) => entrada.isIntersecting)
            .sort((a, b) =>
                a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
            )
            .forEach((entrada) => {

                const el = entrada.target;

                mostrar(el, atraso);
                atraso += Number(el.dataset.passo) || 110;

                observador.unobserve(el);

            });

    },

    {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
    }

);

alvos.forEach((el) => observador.observe(el));


/* pinturas laterais deslizam para dentro; a linha da trajetória se desenha */

const decoracoes = new IntersectionObserver(

    (entradas) => {

        entradas.forEach((entrada) => {

            if (!entrada.isIntersecting) return;

            entrada.target.classList.add("art-in");

            const linha = entrada.target.querySelector(".timeline");

            if (linha) linha.classList.add("line-in");

            decoracoes.unobserve(entrada.target);

        });

    },

    { threshold: 0.2 }

);

document
    .querySelectorAll(".technology-section, .timeline-section")
    .forEach((secao) => decoracoes.observe(secao));


/* =========================================
   BOTÃO DE TEMA
========================================= */

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", () => {

    const claro = document.body.classList.toggle("light-mode");

    themeButton.setAttribute("aria-pressed", claro);

});


/* =========================================
   MENU NO CELULAR (botão de 3 riscos)
========================================= */

const menuBarra = document.querySelector(".navbar");
const menuBotao = document.getElementById("menuToggle");

menuBotao.addEventListener("click", () => {

    const aberto = menuBarra.classList.toggle("open");

    menuBotao.setAttribute("aria-expanded", aberto);

});

document.querySelectorAll(".navbar nav a").forEach((link) => {

    link.addEventListener("click", () => {

        menuBarra.classList.remove("open");
        menuBotao.setAttribute("aria-expanded", "false");

    });

});


/* =========================================
   MENU: item da seção atual fica destacado
========================================= */

const linksMenu = document.querySelectorAll(".navbar nav a");

linksMenu.forEach((link) => {

    link.addEventListener("click", () => {

        linksMenu.forEach((item) => item.classList.remove("active"));

        link.classList.add("active");

    });

});

const secoesMenu = document.querySelectorAll("main section[id]");

const espiao = new IntersectionObserver(

    (entradas) => {

        entradas.forEach((entrada) => {

            if (!entrada.isIntersecting) return;

            linksMenu.forEach((link) => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${entrada.target.id}`
                );

            });

        });

    },

    { rootMargin: "-45% 0px -50% 0px" }

);

secoesMenu.forEach((secao) => espiao.observe(secao));


/* =========================================
   BARRA DE PROGRESSO + MENU QUE ENCOLHE
========================================= */

const barra = document.createElement("div");
barra.className = "scroll-progress";
document.body.appendChild(barra);

const menu = document.querySelector(".navbar");

let esperando = false;

function aoRolar() {

    const total = document.documentElement.scrollHeight - window.innerHeight;
    const progresso = total > 0 ? window.scrollY / total : 0;

    barra.style.transform = `scaleX(${progresso})`;
    menu.classList.toggle("scrolled", window.scrollY > 60);

    esperando = false;

}

window.addEventListener("scroll", () => {

    if (!esperando) {

        esperando = true;
        requestAnimationFrame(aoRolar);

    }

}, { passive: true });

aoRolar();


/* =========================================
   CARROSSEIS (Projetos e Destaques)
   (setas, bolinhas, arrastar com o dedo e passagem automática, bem devagar)
========================================= */

function criarCarrossel(carrossel, intervalo) {

    if (!carrossel) return;

    const trilho = carrossel.querySelector(".carousel-track");
    const cartoes = [...trilho.children];
    const bolinhas = carrossel.querySelector(".carousel-dots");
    const anterior = carrossel.querySelector(".prev");
    const proximo = carrossel.querySelector(".next");

    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let atual = 0;
    let temporizador = null;

    function porTela() {

        return Number(getComputedStyle(trilho).getPropertyValue("--per-view")) || 1;

    }

    function paginas() {

        return Math.max(1, cartoes.length - porTela() + 1);

    }

    function desenharBolinhas() {

        bolinhas.innerHTML = "";

        for (let i = 0; i < paginas(); i++) {

            const b = document.createElement("button");
            b.type = "button";
            b.setAttribute("aria-label", `Ir para o item ${i + 1}`);
            b.addEventListener("click", () => { ir(i); iniciar(); });
            bolinhas.appendChild(b);

        }

    }

    function ir(indice) {

        const total = paginas();

        /* dá a volta: do último volta para o primeiro e vice-versa */
        atual = (indice + total) % total;

        const gap = parseFloat(getComputedStyle(trilho).columnGap) || 0;
        const passo = cartoes[0].getBoundingClientRect().width + gap;

        trilho.style.transform = `translateX(${-atual * passo}px)`;

        [...bolinhas.children].forEach((b, i) => b.classList.toggle("active", i === atual));

    }

    function iniciar() {

        parar();

        if (reduzir) return;

        temporizador = setInterval(() => ir(atual + 1), intervalo);

    }

    function parar() {

        clearInterval(temporizador);

    }

    anterior.addEventListener("click", () => { ir(atual - 1); iniciar(); });
    proximo.addEventListener("click", () => { ir(atual + 1); iniciar(); });

    carrossel.addEventListener("mouseenter", parar);
    carrossel.addEventListener("mouseleave", iniciar);

    /* não fica passando enquanto a aba está escondida */
    document.addEventListener("visibilitychange", () => {

        if (document.hidden) parar(); else iniciar();

    });

    /* arrastar (celular) */

    let inicioX = null;

    carrossel.addEventListener("touchstart", (e) => { inicioX = e.touches[0].clientX; parar(); }, { passive: true });

    carrossel.addEventListener("touchend", (e) => {

        if (inicioX === null) return;

        const diferenca = e.changedTouches[0].clientX - inicioX;

        if (Math.abs(diferenca) > 45) ir(atual + (diferenca < 0 ? 1 : -1));

        inicioX = null;
        iniciar();

    });

    window.addEventListener("resize", () => {

        desenharBolinhas();
        ir(Math.min(atual, paginas() - 1));

    });

    desenharBolinhas();
    ir(0);
    iniciar();

}

/* o segundo número é o tempo (em ms) que cada item fica parado antes de passar */
criarCarrossel(document.getElementById("projetosCarousel"), 6500);
criarCarrossel(document.getElementById("destaquesCarousel"), 8000);


/* =========================================
   FUNDOS: troca suave entre as três pinturas ao rolar
   (e desloca a pintura de leve, para dar profundidade)

   tela inicial ............ inicio.jpg
   Sobre mim até Tecnologias  meio.jpg
   Trajetória até o fim .... final.jpg
========================================= */

(function () {

    const camadas = [...document.querySelectorAll(".bg-parallax")];

    if (!camadas.length) return;

    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const camadaMeio = document.querySelector('.bg-parallax[data-zone="meio"]');
    const camadaFinal = document.querySelector('.bg-parallax[data-zone="final"]');

    /* a seção onde cada nova pintura começa */
    const comecoMeio = document.getElementById("sobre");
    const comecoFinal = document.getElementById("trajetoria");

    let pronto = false;

    /* 0 = ainda não chegou, 1 = já trocou por completo.
       A troca acontece enquanto o começo da seção sobe pela tela. */
    function progressoDaTroca(secao) {

        if (!secao) return 0;

        const altura = window.innerHeight;
        const topo = secao.getBoundingClientRect().top;

        return Math.max(0, Math.min(1, (altura - topo) / (altura * 0.8)));

    }

    function mostrar(camada, opacidade) {

        if (!camada) return;

        camada.style.opacity = opacidade;
        camada.style.visibility = opacidade <= 0.001 ? "hidden" : "visible";

    }

    function atualizar() {

        const total = document.documentElement.scrollHeight - window.innerHeight;
        const progresso = total > 0 ? window.scrollY / total : 0;

        if (!reduzir) {

            /* no topo mostra a parte de baixo da pintura; ao rolar, ela desliza de leve */
            const deslocamento = `translate3d(0, ${(progresso - 0.5) * 6}%, 0)`;

            camadas.forEach((camada) => { camada.style.transform = deslocamento; });

        }

        /* a pintura da tela inicial fica sempre embaixo; as outras entram por cima */
        mostrar(camadaMeio, progressoDaTroca(comecoMeio));
        mostrar(camadaFinal, progressoDaTroca(comecoFinal));

        pronto = false;

    }

    window.addEventListener("scroll", () => {

        if (!pronto) {

            pronto = true;
            requestAnimationFrame(atualizar);

        }

    }, { passive: true });

    window.addEventListener("resize", atualizar);

    atualizar();

})();


/* =========================================
   DESTAQUES: fotos passando sozinhas (Prestígio)
========================================= */

document.querySelectorAll(".slider").forEach((slider) => {

    const fotos = [...slider.querySelectorAll(".slide")];
    const bolinhas = slider.querySelector(".slider-dots");
    const intervalo = Number(slider.dataset.interval) || 4000;

    if (fotos.length < 2) return;

    fotos.forEach(() => bolinhas.appendChild(document.createElement("i")));

    let atual = 0;

    function mostrarFoto(indice) {

        atual = (indice + fotos.length) % fotos.length;

        fotos.forEach((foto, i) => foto.classList.toggle("is-active", i === atual));
        [...bolinhas.children].forEach((b, i) => b.classList.toggle("active", i === atual));

    }

    mostrarFoto(0);

    let relogio = setInterval(() => mostrarFoto(atual + 1), intervalo);

    /* pausa enquanto o mouse está em cima, para dar tempo de olhar */
    slider.addEventListener("mouseenter", () => clearInterval(relogio));
    slider.addEventListener("mouseleave", () => {

        relogio = setInterval(() => mostrarFoto(atual + 1), intervalo);

    });

});


/* =========================================
   DESTAQUES: ampliar a foto
   (clicando na foto ou no botão "Ampliar foto")
========================================= */

(function () {

    const caixa = document.getElementById("lightbox");

    if (!caixa) return;

    const imagem = caixa.querySelector("img");

    function abrir(foto) {

        if (!foto) return;

        imagem.src = foto.currentSrc || foto.src;
        imagem.alt = foto.alt;
        caixa.hidden = false;

    }

    function fechar() {

        caixa.hidden = true;
        imagem.src = "";

    }

    document.querySelectorAll("img[data-zoom]").forEach((foto) => {

        foto.addEventListener("click", () => abrir(foto));

    });

    /* botão "Ampliar foto": abre a foto do próprio card
       (no Prestígio, a que estiver aparecendo naquele momento) */

    document.querySelectorAll(".news-more").forEach((botao) => {

        botao.addEventListener("click", () => {

            const card = botao.closest(".news-card");

            const foto = botao.dataset.open === "slide"
                ? card.querySelector(".slide.is-active img")
                : card.querySelector(".frame img");

            abrir(foto);

        });

    });

    caixa.addEventListener("click", fechar);

    document.addEventListener("keydown", (e) => {

        if (e.key === "Escape" && !caixa.hidden) fechar();

    });

})();