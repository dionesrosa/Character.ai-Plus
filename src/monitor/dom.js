import {
    AD_BUTTON_SELECTOR,
    DIALOG_SELECTOR,
    MESSAGE_SELECTOR
} from '../config/selectors.js';

function obterMensagem(no) {
    const elemento = no instanceof Element ? no : no.parentElement;
    if (!(elemento instanceof Element)) return null;

    return elemento.matches(MESSAGE_SELECTOR)
        ? elemento
        : elemento.closest(MESSAGE_SELECTOR);
}

function adicionarMensagens(no, mensagens) {
    if (!(no instanceof Element)) return;

    const mensagem = obterMensagem(no);
    if (mensagem) {
        mensagens.add(mensagem);
        return;
    }

    no.querySelectorAll(MESSAGE_SELECTOR).forEach(item => mensagens.add(item));
}

function invalidarFormatacao(mensagem) {
    mensagem.querySelectorAll('[data-caiextras-formatado]').forEach(elemento => {
        elemento.removeAttribute('data-caiextras-formatado');
    });
}

export function iniciarMonitoramento({
    aoAtualizarMensagem,
    aoAtualizarAnuncios,
    aoFecharModal
}) {
    let agendado = false;
    const mensagensPendentes = new Set();
    let atualizarAnuncios = false;
    let fecharModalPendente = false;

    const detectarAtualizacaoDeInterface = no => {
        const elemento = no instanceof Element ? no : no.parentElement;
        if (!(elemento instanceof Element)) return;

        if (elemento.matches(AD_BUTTON_SELECTOR) || elemento.querySelector(AD_BUTTON_SELECTOR)) {
            atualizarAnuncios = true;
        }

        const dialogo = elemento.matches(DIALOG_SELECTOR)
            ? elemento
            : elemento.closest(DIALOG_SELECTOR) || elemento.querySelector(DIALOG_SELECTOR);

        if (dialogo) {
            fecharModalPendente = true;
        }
    };

    const processarAtualizacoes = () => {
        agendado = false;
        observador.disconnect();

        try {
            mensagensPendentes.forEach(aoAtualizarMensagem);
            mensagensPendentes.clear();

            if (atualizarAnuncios) {
                aoAtualizarAnuncios();
                atualizarAnuncios = false;
            }

            if (fecharModalPendente) {
                aoFecharModal();
                fecharModalPendente = false;
            }
        } finally {
            observador.observe(document.body, {
                childList: true,
                characterData: true,
                subtree: true
            });
        }
    };

    const agendarAtualizacoes = () => {
        if (agendado) return;
        agendado = true;
        requestAnimationFrame(processarAtualizacoes);
    };

    const observador = new MutationObserver(mutacoes => {
        mutacoes.forEach(mutacao => {
            if (mutacao.type === 'characterData') {
                const mensagem = obterMensagem(mutacao.target);
                if (mensagem) {
                    mensagensPendentes.add(mensagem);
                    invalidarFormatacao(mensagem);
                }
                detectarAtualizacaoDeInterface(mutacao.target);
                return;
            }

            const mensagemDoAlvo = obterMensagem(mutacao.target);
            if (mensagemDoAlvo) {
                mensagensPendentes.add(mensagemDoAlvo);
                invalidarFormatacao(mensagemDoAlvo);
            }

            mutacao.addedNodes.forEach(no => {
                adicionarMensagens(no, mensagensPendentes);
                detectarAtualizacaoDeInterface(no);
            });
        });

        mensagensPendentes.forEach(invalidarFormatacao);
        if (mensagensPendentes.size || atualizarAnuncios || fecharModalPendente) {
            agendarAtualizacoes();
        }
    });

    observador.observe(document.body, {
        childList: true,
        characterData: true,
        subtree: true
    });
}
