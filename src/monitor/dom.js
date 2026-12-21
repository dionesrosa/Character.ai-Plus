import { MESSAGE_SELECTOR } from '../config/selectors.js';

export function iniciarMonitoramento({ aoAtualizar }) {
    const observador = new MutationObserver(mutacoes => {
        mutacoes.forEach(mutacao => {
            let alvo = mutacao.target;

            if (mutacao.type === 'characterData') {
                alvo = alvo.parentElement;
            }

            if (alvo instanceof Element) {
                const mensagem = alvo.closest(MESSAGE_SELECTOR);

                if (mensagem) {
                    mensagem.querySelectorAll('[data-caiextras-formatado]').forEach(elemento => {
                        elemento.removeAttribute('data-caiextras-formatado');
                    });
                }
            }

            mutacao.addedNodes.forEach(no => {
                if (no.nodeType !== Node.ELEMENT_NODE) return;

                const mensagem = no.closest(MESSAGE_SELECTOR);

                if (mensagem) {
                    mensagem.querySelectorAll('[data-caiextras-formatado]').forEach(elemento => {
                        elemento.removeAttribute('data-caiextras-formatado');
                    });
                }
            });
        });

        observador.disconnect();
        try {
            aoAtualizar();
        } finally {
            observador.observe(document.body, {
                childList: true,
                characterData: true,
                subtree: true
            });
        }
    });

    observador.observe(document.body, {
        childList: true,
        characterData: true,
        subtree: true
    });
}
