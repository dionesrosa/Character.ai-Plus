import { MESSAGE_CONTENT_SELECTOR } from '../config/selectors.js';
import { limparFala } from '../core/formatting.js';

export function formatarMensagens() {
    document.querySelectorAll(MESSAGE_CONTENT_SELECTOR).forEach(paragrafo => {
        if (paragrafo.dataset.caiextrasFormatado) return;

        paragrafo.dataset.caiextrasFormatado = '1';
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
            texto.split(/\r?\n/).forEach((parte, indice) => {
                if (indice > 0) {
                    limparFalaAtual();
                }
                if (parte) {
                    falaAtual += parte;
                }
            });
        };

        Array.from(paragrafo.childNodes).forEach(no => {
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
        paragrafo.replaceChildren(fragmento);
    });
}
