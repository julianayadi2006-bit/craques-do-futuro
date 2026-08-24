/* =====================================================
   CRAQUES DO FUTURO
   JAVASCRIPT PRINCIPAL
===================================================== */


/* =========================
   MENU MOBILE
========================= */

const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("nav");

menuButton.addEventListener("click", function () {

    nav.classList.toggle("active");

    if (nav.classList.contains("active")) {
        menuButton.textContent = "✕";
    } else {
        menuButton.textContent = "☰";
    }

});


/* =========================
   FECHAR MENU AO CLICAR
========================= */

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        nav.classList.remove("active");
        menuButton.textContent = "☰";

    });

});


/* =========================
   ANO AUTOMÁTICO NO RODAPÉ
========================= */

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


/* =========================
   BOTÃO VOLTAR AO TOPO
========================= */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 500) {

        backToTop.classList.add("visible");

    } else {

        backToTop.classList.remove("visible");

    }

});


backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================
   FORMULÁRIO
========================= */

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const responsavel = document.getElementById("responsavel").value;
    const aluno = document.getElementById("aluno").value;
    const idade = document.getElementById("idade").value;
    const telefone = document.getElementById("telefone").value;
    const categoria = document.getElementById("categoria").value;

    if (
        responsavel === "" ||
        aluno === "" ||
        idade === "" ||
        telefone === "" ||
        categoria === ""
    ) {

        formMessage.textContent =
            "Por favor, preencha todos os campos obrigatórios.";

        formMessage.classList.add("success");

        return;
    }


    formMessage.textContent =
        "⚽ Solicitação enviada com sucesso! Entraremos em contato em breve.";

    formMessage.classList.add("success");

    contactForm.reset();

});


/* =========================
   ANIMAÇÃO AO ENTRAR NA TELA
========================= */

const animatedElements = document.querySelectorAll(
    ".category-card, .value-card, .team-card, .plan-card, .gallery-item"
);


const observer = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


animatedElements.forEach(function (element) {

    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition = "opacity 0.6s ease, transform 0.6s ease";

    observer.observe(element);

});


/* =========================
   MÁSCARA SIMPLES DE TELEFONE
========================= */

const telefoneInput = document.getElementById("telefone");

telefoneInput.addEventListener("input", function () {

    let value = telefoneInput.value.replace(/\D/g, "");

    if (value.length > 11) {
        value = value.substring(0, 11);
    }

    if (value.length <= 10) {

        value = value.replace(
            /^(\d{2})(\d)/,
            "($1) $2"
        );

        value = value.replace(
            /(\d{4})(\d)/,
            "$1-$2"
        );

    } else {

        value = value.replace(
            /^(\d{2})(\d)/,
            "($1) $2"
        );

        value = value.replace(
            /(\d{5})(\d)/,
            "$1-$2"
        );

    }

    telefoneInput.value = value;

});


/* =========================
   EFEITO NO CABEÇALHO
========================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        header.style.background = "rgba(3, 26, 11, 0.99)";

    } else {

        header.style.background = "rgba(7, 42, 20, 0.97)";

    }

});