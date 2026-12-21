import { AD_BUTTON_SELECTOR, AD_LABEL } from '../config/selectors.js';

export function ocultarAnuncios() {
    try {
        document.querySelectorAll(AD_BUTTON_SELECTOR).forEach(botao => {
            if (botao.dataset.caiextrasProcessado) return;

            botao.dataset.caiextrasProcessado = '1';

            const temTexto = botao.textContent.includes(AD_LABEL);
            const temAriaLabel = botao.getAttribute('aria-label')?.includes(AD_LABEL) || false;

            if (temTexto || temAriaLabel) {
                botao.closest('div.w-full')
                    ?.style.setProperty('display', 'none', 'important');
            }
        });
    } catch (erro) {
        console.error('[C.AI-Extras] Erro ao ocultar anúncios:', erro);
    }
}
