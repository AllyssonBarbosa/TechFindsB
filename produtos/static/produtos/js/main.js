document.addEventListener('DOMContentLoaded', function () {
    // Botões "Ver mais" -> abrem o modal
    const botoes = document.querySelectorAll('.btn-ver-mais');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalTitulo = document.getElementById('modalTitulo');
    const modalDescricao = document.getElementById('modalDescricao');
    const modalFechar = document.getElementById('modalFechar');

    botoes.forEach(function (botao) {
        const descricao = botao.previousElementSibling;

        // Esconde o botão se o texto já couber sem cortar
        if (descricao.scrollHeight <= descricao.clientHeight + 1) {
            botao.style.display = 'none';
            return;
        }

        botao.addEventListener('click', function () {
            modalTitulo.textContent = botao.dataset.nome;
            modalDescricao.textContent = botao.dataset.descricao;
            modalOverlay.classList.add('aberto');
        });
    });

    function fecharModal() {
        modalOverlay.classList.remove('aberto');
    }

    modalFechar.addEventListener('click', fecharModal);

    // Fecha clicando fora da caixa (no fundo escurecido)
    modalOverlay.addEventListener('click', function (e) {
        if (e.target === modalOverlay) fecharModal();
    });

    // Fecha com a tecla Esc
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') fecharModal();
    });

    // Menu hambúrguer
    const menuToggle = document.getElementById('menuToggle');
    const menuItens = document.getElementById('menuItens');

    if (menuToggle && menuItens) {
        menuToggle.addEventListener('click', function () {
            menuItens.classList.toggle('aberto');
        });
    }
});