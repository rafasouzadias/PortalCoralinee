// Script para o banner de aceite de cookies
document.addEventListener('DOMContentLoaded', function() {
    const cookieBanner = document.querySelector('.cookie-banner');
    const acceptButton = document.getElementById('accept-cookies');

    // Verifica se o usuário já aceitou os cookies
    // Se a chave "cookiesAccepted" não existir no localStorage, exibe o banner
    if (!localStorage.getItem('cookiesAccepted')) {
        cookieBanner.style.display = 'block';
    }

    // Adiciona um evento de clique ao botão "Aceitar"
    acceptButton.addEventListener('click', function() {
        // Armazena a preferência do usuário no localStorage
        localStorage.setItem('cookiesAccepted', 'true');
        // Oculta o banner
        cookieBanner.style.display = 'none';
    });
});
