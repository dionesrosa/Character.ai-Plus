import {
    CLOSE_MODAL_SELECTOR,
    DIALOG_SELECTOR,
    MESSAGE_SELECTOR
} from '../config/selectors.js';

let fechandoModal = false;

export function fecharModal() {
    if (fechandoModal) return;

    fechandoModal = true;
    let tentativas = 0;

    const timer = setInterval(() => {
        const dialog = document.querySelector(DIALOG_SELECTOR);

        if (dialog && (
            dialog.matches(MESSAGE_SELECTOR) ||
            dialog.querySelector(MESSAGE_SELECTOR)
        )) {
            clearInterval(timer);
            fechandoModal = false;
            return;
        }

        const botao = document.querySelector(CLOSE_MODAL_SELECTOR);

        if (botao) {
            botao.click();
        }

        if (++tentativas >= 20 || !dialog) {
            clearInterval(timer);
            fechandoModal = false;
        }
    }, 100);
}
