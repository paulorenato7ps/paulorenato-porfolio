/* ===================================================
   INTERAÇÕES COM JAVASCRIPT (VANILLA - SEM FRAMEWORKS)
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --- 1. ALTERNÂNCIA DE TEMA (CLARO / ESCURO) --- */
    const themeBtn = document.getElementById('theme-toggle');
    
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        if (document.body.classList.contains('dark-mode')) {
            themeBtn.textContent = '☀️ Claro';
        } else {
            themeBtn.textContent = '🌙 Escuro';
        }
    });

    /* --- 2. MENU RESPONSIVO MOBILE --- */
    const menuBtn = document.getElementById('menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle para abrir/fechar menu mobile
    menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Fecha o menu ao clicar em qualquer link da navegação
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });

    /* --- 3. VALIDAÇÃO E SIMULAÇÃO DO FORMULÁRIO DE CONTATO --- */
    const form = document.getElementById('contact-form');
    const modal = document.getElementById('modal');
    const closeModalBtn = document.getElementById('close-modal');
    const modalOkBtn = document.getElementById('modal-ok-btn');

    // Função para validar e-mail via Expressão Regular (Regex)
    function isEmailValid(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Impede o envio padrão da página

        let isValid = true;

        // Limpa mensagens de erro anteriores
        document.getElementById('error-nome').textContent = '';
        document.getElementById('error-email').textContent = '';
        document.getElementById('error-mensagem').textContent = '';

        // Obtenção dos valores digitados
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        // Validação do Campo Nome
        if (nome === '') {
            document.getElementById('error-nome').textContent = 'Por favor, informe o seu nome.';
            isValid = false;
        }

        // Validação do Campo E-mail
        if (email === '') {
            document.getElementById('error-email').textContent = 'Por favor, informe o seu e-mail.';
            isValid = false;
        } else if (!isEmailValid(email)) {
            document.getElementById('error-email').textContent = 'Insira um e-mail válido (ex: usuario@dominio.com).';
            isValid = false;
        }

        // Validação do Campo Mensagem
        if (mensagem === '') {
            document.getElementById('error-mensagem').textContent = 'Por favor, digite a sua mensagem.';
            isValid = false;
        }

        // Se todos os campos estiverem válidos, exibe a modal e limpa o formulário
        if (isValid) {
            modal.style.display = 'flex';
            form.reset(); // Limpa os campos
        }
    });

    /* --- 4. CONTROLE DA JANELA MODAL --- */
    function closeModal() {
        modal.style.display = 'none';
    }

    closeModalBtn.addEventListener('click', closeModal);
    modalOkBtn.addEventListener('click', closeModal);

    // Fecha a modal se o usuário clicar fora da caixa do conteúdo
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });
});