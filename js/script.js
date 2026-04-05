// 💖 CORAÇÕES SUBINDO AUTOMÁTICOS
function criarCoracao() {
    const coracao = document.createElement("div");
    coracao.innerText = "💖";
    coracao.classList.add("coracao");

    coracao.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(coracao);

    setTimeout(() => coracao.remove(), 4000);
}
setInterval(criarCoracao, 500);


// 💖 CORAÇÃO AO CLICAR (CORRIGIDO)
document.addEventListener("click", function(e) {

    // não criar quando clicar no like
    if (e.target.closest(".like")) return;

    const coracao = document.createElement("div");
    coracao.innerText = "💖";
    coracao.classList.add("coracao");

    coracao.style.left = e.clientX + "px";
    coracao.style.top = e.clientY + "px";

    document.body.appendChild(coracao);

    setTimeout(() => coracao.remove(), 1000);
});


// ✍️ TEXTO SENDO ESCRITO
const texto = "Essa história ainda está sendo construída... ❤️";
let i = 0;

function escrever() {
    const elemento = document.getElementById("texto");

    if (elemento && i < texto.length) {
        elemento.innerHTML += texto.charAt(i);
        i++;
        setTimeout(escrever, 50);
    }
}


// ⏱️ CONTADOR
function atualizarContador() {
    const dataInicio = new Date("2024-05-05");
    const agora = new Date();
    const diferenca = agora - dataInicio;

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferenca / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferenca / (1000 * 60)) % 60);

    const contador = document.getElementById("contador");

    if (contador) {
        contador.innerHTML = `Estamos juntos há ${dias} dias, ${horas}h ${minutos}min ❤️`;
    }
}
setInterval(atualizarContador, 1000);


// 💌 CARTA
function abrirCarta() {
    const msg = document.getElementById("mensagem");
    if (msg) msg.style.opacity = "1";
}

function mostrarAmor() {
    const msg = document.getElementById("mensagem");
    if (msg) {
        msg.style.opacity = "1";
        msg.scrollIntoView({ behavior: "smooth", block: "center" });
    }
}

function mostrarFinal() {
    const final = document.getElementById("final");
    if (final) {
        final.style.opacity = "1";
        final.scrollIntoView({ behavior: "smooth", block: "center" });
    }
}


// 🌌 ESTRELAS
function iniciarEstrelas() {
    const canvas = document.getElementById("estrelas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let estrelas = [];

    for (let i = 0; i < 100; i++) {
        estrelas.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 2
        });
    }

    function desenhar() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        estrelas.forEach(e => {
            ctx.beginPath();
            ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
            ctx.fillStyle = "white";
            ctx.fill();
        });

        requestAnimationFrame(desenhar);
    }

    desenhar();
}


// 📸 LIGHTBOX
function iniciarLightbox() {
    const fotos = document.querySelectorAll(".foto img");
    const overlay = document.getElementById("overlay");
    const imgExpandida = document.getElementById("imgExpandida");

    if (!overlay || !imgExpandida) return;

    fotos.forEach(img => {
        img.addEventListener("click", () => {

            const rect = img.getBoundingClientRect();

            const clone = img.cloneNode();
            clone.style.position = "fixed";
            clone.style.top = rect.top + "px";
            clone.style.left = rect.left + "px";
            clone.style.width = rect.width + "px";
            clone.style.height = rect.height + "px";
            clone.style.transition = "all 0.5s ease";
            clone.style.zIndex = "9999";

            document.body.appendChild(clone);

            overlay.classList.add("ativo");
            imgExpandida.src = img.src;

            setTimeout(() => {
                clone.style.top = "10%";
                clone.style.left = "50%";
                clone.style.transform = "translate(-50%, 0)";
                clone.style.width = "70%";
                clone.style.height = "auto";
            }, 10);

            setTimeout(() => clone.remove(), 500);
        });
    });

    overlay.addEventListener("click", () => {
        overlay.classList.remove("ativo");
    });
}


// ❤️ SISTEMA DE LIKE (ÚNICO E CORRIGIDO)
function iniciarLikes() {
    document.querySelectorAll(".foto").forEach((foto, index) => {

        const botao = foto.querySelector(".like");
        const contador = foto.querySelector(".contador");

        if (!botao || !contador) return;

        const chave = "like_" + index;

        let salvo = localStorage.getItem(chave);
        if (salvo) contador.innerText = salvo;

        botao.addEventListener("click", function(e) {
            e.stopPropagation();

            let numero = parseInt(contador.innerText) || 0;
            numero++;

            contador.innerText = numero;
            localStorage.setItem(chave, numero);

            botao.style.transform = "scale(1.3)";
            setTimeout(() => {
                botao.style.transform = "scale(1)";
            }, 200);
        });
    });
}

function iniciarPosts() {
    const posts = document.querySelectorAll(".post");
    const comentarios = JSON.parse(localStorage.getItem("comentarios") || "{}");
    const likes = JSON.parse(localStorage.getItem("likes") || "{}");
    const favoritos = new Set(JSON.parse(localStorage.getItem("favoritos") || "[]"));

    function salvarStorage() {
        localStorage.setItem("likes", JSON.stringify(likes));
        localStorage.setItem("comentarios", JSON.stringify(comentarios));
        localStorage.setItem("favoritos", JSON.stringify(Array.from(favoritos)));
    }

    function atualizarFavoritos() {
        const grid = document.getElementById("favoritosGrid");
        if (!grid) return;
        grid.innerHTML = "";

        if (favoritos.size === 0) {
            grid.innerHTML = '<p class="nenhum-favorito">Nenhum favorito ainda. Salve as fotos que você mais gosta!</p>';
            return;
        }

        favoritos.forEach(id => {
            const post = document.querySelector(`.post[data-id="${id}"]`);
            if (!post) return;

            const imagem = post.querySelector("img").cloneNode();
            const text = post.querySelector(".caption").innerText;

            const card = document.createElement("div");
            card.className = "favorito-card";
            card.appendChild(imagem);

            const p = document.createElement("p");
            p.innerText = text;
            card.appendChild(p);

            grid.appendChild(card);
        });
    }

    function renderComments(post, id) {
        const commentsList = post.querySelector(".comments-list");
        if (!commentsList) return;
        commentsList.innerHTML = "";
        const lista = comentarios[id] || [];

        if (lista.length === 0) {
            const vazio = document.createElement("div");
            vazio.className = "comment";
            vazio.innerText = "Seja o primeiro a comentar!";
            commentsList.appendChild(vazio);
            return;
        }

        lista.forEach(texto => {
            const linha = document.createElement("div");
            linha.className = "comment";
            linha.innerText = texto;
            commentsList.appendChild(linha);
        });
    }

    function copiarLink(text, url) {
        const conteudo = `${text}\n${url}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(conteudo).then(() => {
                alert("Link copiado! Agora compartilhe em qualquer rede social.");
            }).catch(() => {
                prompt("Copie este link", conteudo);
            });
        } else {
            prompt("Copie este link", conteudo);
        }
    }

    function compartilharPost(id) {
        const post = document.querySelector(`.post[data-id="${id}"]`);
        if (!post) return;

        const caption = post.querySelector(".caption").innerText;
        const url = window.location.href;
        const shareText = `${caption} — Veja nossa memória!`;

        if (navigator.share) {
            navigator.share({
                title: "Nosso Museu",
                text: shareText,
                url: url
            }).catch(() => {
                copiarLink(shareText, url);
            });
        } else {
            copiarLink(shareText, url);
        }
    }

    posts.forEach(post => {
        const id = post.dataset.id;
        const likeBtn = post.querySelector(".like-btn");
        const saveBtn = post.querySelector(".save-btn");
        const commentToggle = post.querySelector(".comment-toggle-btn");
        const commentsSection = post.querySelector(".comments-section");
        const commentForm = post.querySelector(".comment-form");
        const commentInput = post.querySelector(".comment-input");
        const likeCount = post.querySelector(".like-count");
        const shareBtn = post.querySelector(".share-btn");

        if (likeCount && likes[id] != null) {
            likeCount.innerText = likes[id];
        }

        if (favoritos.has(id) && saveBtn) {
            saveBtn.classList.add("active");
            saveBtn.innerText = "⭐ Salvo";
        }

        renderComments(post, id);

        if (likeBtn) {
            likeBtn.addEventListener("click", () => {
                likes[id] = (likes[id] || 0) + 1;
                if (likeCount) likeCount.innerText = likes[id];
                salvarStorage();
            });
        }

        if (saveBtn) {
            saveBtn.addEventListener("click", () => {
                if (favoritos.has(id)) {
                    favoritos.delete(id);
                    saveBtn.classList.remove("active");
                    saveBtn.innerText = "⭐ Favorito";
                } else {
                    favoritos.add(id);
                    saveBtn.classList.add("active");
                    saveBtn.innerText = "⭐ Salvo";
                }
                salvarStorage();
                atualizarFavoritos();
            });
        }

        if (commentToggle && commentsSection) {
            commentToggle.addEventListener("click", () => {
                commentsSection.classList.toggle("hidden");
            });
        }

        if (commentForm && commentInput) {
            commentForm.addEventListener("submit", event => {
                event.preventDefault();
                const texto = commentInput.value.trim();
                if (!texto) return;

                comentarios[id] = comentarios[id] || [];
                comentarios[id].push(texto);
                salvarStorage();
                renderComments(post, id);
                commentInput.value = "";
            });
        }

        if (shareBtn) {
            shareBtn.addEventListener("click", () => compartilharPost(id));
        }
    });

    atualizarFavoritos();
}


// 🌀 EFEITO 3D
function iniciar3D() {
    document.querySelectorAll(".foto").forEach(card => {
        const fotoImg = card.querySelector("img");
        card.style.transformStyle = "preserve-3d";
        card.style.transition = "transform 0.18s ease, box-shadow 0.18s ease";
        card.style.transformOrigin = "center center";
        card.style.willChange = "transform";

        if (fotoImg) {
            fotoImg.style.transformStyle = "preserve-3d";
            fotoImg.style.transition = "transform 0.18s ease";
            fotoImg.style.willChange = "transform";
        }

        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = -(y - centerY) / 8;
            const rotateY = (x - centerX) / 8;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.06)`;
            card.style.boxShadow = "0 40px 100px rgba(0,0,0,0.32)";

            if (fotoImg) {
                fotoImg.style.transform = "translateZ(18px) scale(1.02)";
            }

            card.style.setProperty('--x', x + 'px');
            card.style.setProperty('--y', y + 'px');
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
            card.style.boxShadow = "0 22px 50px rgba(0,0,0,0.25)";
            if (fotoImg) {
                fotoImg.style.transform = "translateZ(0px) scale(1)";
            }
        });
    });
}


// 🎬 TRANSIÇÃO + PORTAL (UNIFICADO)
document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function(e) {

        const destino = this.href;

        if (destino && destino.includes(window.location.origin)) {
            e.preventDefault();

            const portal = document.getElementById("portal");

            if (portal) {
                portal.style.setProperty('--x', e.clientX + 'px');
                portal.style.setProperty('--y', e.clientY + 'px');
                portal.classList.add("portal-ativo");
            }

            document.body.classList.add("fade-out");

            setTimeout(() => {
                window.location.href = destino;
            }, 800);
        }
    });
});


// 🎵 MÚSICA
const musica = document.getElementById("musica");
const btn = document.getElementById("musicaBtn");

if (musica && btn) {
    btn.addEventListener("click", () => {
        musica.paused ? musica.play() : musica.pause();
    });
}


// 🚀 INICIALIZAÇÃO FINAL
window.addEventListener("load", () => {

    escrever();
    atualizarContador();

    iniciarEstrelas();
    iniciar3D();
    iniciarLightbox();
    iniciarLikes();
    iniciarPosts();

    const alerta = document.getElementById("alerta");
    if (alerta) {
        alerta.style.opacity = "1";
        setTimeout(() => alerta.style.opacity = "0", 3000);
    }

    const loading = document.getElementById("loading");
    if (loading) {
        setTimeout(() => loading.style.display = "none", 2000);
    }

    if ('serviceWorker' in navigator) {
        // service worker registration removed to restore original page behavior
    }
});