// Consulta segura (retorna null em caso de erro)
const consultaSegura = (seletor, raiz = document) => {
    try {
        return raiz.querySelector(seletor);
    } catch (e) {
        return null;
    }
};

// Consulta segura para múltiplos elementos (retorna array vazio em caso de erro)
const consultaTodosSegura = (seletor, raiz = document) => {
    try {
        return Array.from(raiz.querySelectorAll(seletor));
    } catch (e) {
        return [];
    }
};

// Remove marcadores de formatação sem alterar o texto da mensagem.
function limparFala(texto) {
    texto = texto.trim();

    texto = texto.replace(/^[-–—]+\s*/, '');
    texto = texto.replace(/^[\s*_]+/, '');
    texto = texto.replace(/[\s*_]+$/, '');
    return texto.trim();
}

// Log de aviso personalizado
function logAviso(...args) {
    console.warn('[C.AI-Extras]', ...args);
}

// CSS personalizado
GM_addStyle(`
    .caiextras-linha-fala {
        display: block;
        margin: 6px 0;
    }

    .caiextras-linha-narracao {
        display: block;
        margin: 6px 0;
    }

    .caiextras-fala {
        font-weight: 600;
    }

    .caiextras-narracao {
        color: #ff8ac7;
        font-style: italic;
        opacity: .9;
    }

    [data-testid="completed-message"] ul,
    [data-testid="streaming-message"] ul {
        list-style: none !important;
        padding-left: 0 !important;
        margin: 0 !important;
    }
`);

// Oculta blocos de anúncios
function ocultarAnuncios() {
    try {
        const banners = consultaTodosSegura('button').forEach(banner => {
            // Evita processar o mesmo botão várias vezes
            if (banner.dataset.caiextrasProcessado) return;

            banner.dataset.caiextrasProcessado = '1';

            // Verifica se o texto visível OU o aria-label contêm "Ocultar anúncios"
            const temTexto = banner.textContent.includes('Ocultar anúncios');
            const temAriaLabel = banner.getAttribute('aria-label')?.includes('Ocultar anúncios') || false;

            if (temTexto || temAriaLabel) {
                banner.closest('div.w-full')
                    ?.style.setProperty('display', 'none', 'important');
            }
        });

    } catch (erro) {
        console.error('[C.AI-Extras] Erro ao ocultar anúncios:', erro);
    }
}

let fechandoModal = false;

function fecharModal() {
    if (fechandoModal) return;

    fechandoModal = true;

    let tentativas = 0;

    const timer = setInterval(() => {
        const botao = document.querySelector('button[aria-label="Fechar"]');

        if (botao) {
            botao.click();
        }

        const dialog = document.querySelector('[role="dialog"]');

        if (++tentativas >= 20 || !dialog) {
            clearInterval(timer);
            fechandoModal = false;
        }
    }, 100);
}

function formatarMensagens() {
    document.querySelectorAll(`
        [data-testid="completed-message"] p,
        [data-testid="streaming-message"] p,
        [data-testid="completed-message"] li,
        [data-testid="streaming-message"] li
    `).forEach(p => {
        if (p.dataset.caiextrasFormatado) return;

        p.dataset.caiextrasFormatado = '1';
        const fragmento = document.createDocumentFragment();
        let falaAtual = '';

        const adicionarLinhaFala = texto => {
            const fala = limparFala(texto);
            if (!fala) return;

            const linha = document.createElement('span');
            linha.className = 'caiextras-linha-fala';

            const destaque = document.createElement('strong');
            destaque.className = 'caiextras-fala';
            destaque.textContent = `— ${fala}`;

            linha.appendChild(destaque);
            fragmento.appendChild(linha);
        };

        const limparFalaAtual = () => {
            if (!falaAtual) return;
            adicionarLinhaFala(falaAtual);
            falaAtual = '';
        };

        const adicionarNarracao = texto => {
            const narracao = limparFala(texto);
            if (!narracao) return;

            if (falaAtual) {
                limparFalaAtual();
            }

            const linha = document.createElement('span');
            linha.className = 'caiextras-linha-narracao';

            const destaque = document.createElement('span');
            destaque.className = 'caiextras-narracao';
            destaque.textContent = `(${narracao})`;

            linha.appendChild(destaque);
            fragmento.appendChild(linha);
        };

        const adicionarTexto = texto => {
            const partes = texto.split(/\r?\n/);

            partes.forEach((parte, indice) => {
                if (indice > 0) {
                    limparFalaAtual();
                }
                if (parte) {
                    falaAtual += parte;
                }
            });
        };

        Array.from(p.childNodes).forEach(no => {
            if (no.nodeType === Node.TEXT_NODE) {
                adicionarTexto(no.textContent);
                return;
            }

            if (no.nodeType !== Node.ELEMENT_NODE) return;

            if (no.tagName === 'EM') {
                limparFalaAtual();
                adicionarNarracao(no.textContent);
                return;
            }

            if (no.tagName === 'BR') {
                limparFalaAtual();
                return;
            }

            if (no.tagName === 'LI' || no.tagName === 'STRONG') {
                limparFalaAtual();
                adicionarLinhaFala(no.textContent);
                return;
            }

            limparFalaAtual();
            fragmento.appendChild(no.cloneNode(true));
        });

        limparFalaAtual();
        p.replaceChildren(fragmento);
    });
}

// Executa uma vez ao iniciar
ocultarAnuncios();
formatarMensagens();

// Observa mudanças no DOM
const observador = new MutationObserver(mutacoes => {
    mutacoes.forEach(mutacao => {
        let alvo = mutacao.target;

        if (mutacao.type === 'characterData') {
            alvo = alvo.parentElement;
        }

        if (alvo instanceof Element) {
            const mensagem = alvo.closest(
                '[data-testid="completed-message"], [data-testid="streaming-message"]'
            );

            if (mensagem) {
                mensagem.querySelectorAll('[data-caiextras-formatado]').forEach(elemento => {
                    elemento.removeAttribute('data-caiextras-formatado');
                });
            }
        }

        mutacao.addedNodes.forEach(no => {
            if (no.nodeType !== Node.ELEMENT_NODE) return;

            const mensagem = no.closest(
                '[data-testid="completed-message"], [data-testid="streaming-message"]'
            );

            if (mensagem) {
                mensagem.querySelectorAll('[data-caiextras-formatado]').forEach(elemento => {
                    elemento.removeAttribute('data-caiextras-formatado');
                });
            }
        });
    });

    observador.disconnect();
    try {
        ocultarAnuncios();
        formatarMensagens();
        fecharModal();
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