import { AD_BUTTON_SELECTOR, AD_LABEL, MESSAGE_SELECTOR } from '../config/selectors.js';

export function ocultarAnuncios() {
    try {
        document.querySelectorAll(AD_BUTTON_SELECTOR).forEach(botao => {
            if (botao.dataset.caiextrasProcessado) return;

            botao.dataset.caiextrasProcessado = '1';

            const temTexto = botao.textContent.includes(AD_LABEL);
            const temAriaLabel = botao.getAttribute('aria-label')?.includes(AD_LABEL) || false;

            if (temTexto || temAriaLabel) {
                const container = botao.closest('div.w-full');
                if (!container) return;

                const contemMensagem =
                    container.matches(MESSAGE_SELECTOR) ||
                    Boolean(container.closest(MESSAGE_SELECTOR)) ||
                    Boolean(container.querySelector(MESSAGE_SELECTOR));

                if (contemMensagem) {
                    botao.style.setProperty('display', 'none', 'important');
                } else {
                    container.style.setProperty('display', 'none', 'important');
                }
            }
        });
    } catch (erro) {
        console.error('[C.AI-Extras] Erro ao ocultar anúncios:', erro);
    }
}
