import { MESSAGE_CONTENT_SELECTOR } from '../config/selectors.js';

function obterConteudos(raiz) {
    if (raiz instanceof Element && raiz.matches(MESSAGE_CONTENT_SELECTOR)) {
        return [raiz];
    }

    return Array.from(raiz.querySelectorAll(MESSAGE_CONTENT_SELECTOR));
}

function isLinhaFormatada(no) {
    return no.nodeType === Node.ELEMENT_NODE && (
        no.classList.contains('caiextras-linha-fala') ||
        no.classList.contains('caiextras-linha-narracao')
    );
}

function criarLinhaFala(nos, fragmento) {
    const texto = nos.map(no => no.textContent || '').join('');
    if (!texto.trim()) {
        nos.forEach(no => fragmento.appendChild(no));
        return;
    }

    const linha = document.createElement('span');
    linha.className = 'caiextras-linha-fala';

    if (/^[-–—]/.test(texto.trimStart())) {
        linha.dataset.caiextrasPrefix = 'true';
    }

    nos.forEach(no => linha.appendChild(no));
    fragmento.appendChild(linha);
}

function formatarParagrafo(paragrafo) {
    const nosOriginais = Array.from(paragrafo.childNodes);
    const textoOriginal = paragrafo.textContent;
    const fragmento = document.createDocumentFragment();
    let nosDeFala = [];

    const finalizarFala = () => {
        if (!nosDeFala.length) return;
        criarLinhaFala(nosDeFala, fragmento);
        nosDeFala = [];
    };

    nosOriginais.forEach(no => {
        if (isLinhaFormatada(no)) {
            finalizarFala();
            fragmento.appendChild(no);
            return;
        }

        if (no.nodeType === Node.ELEMENT_NODE && no.tagName === 'BR') {
            finalizarFala();
            fragmento.appendChild(no);
            return;
        }

        if (no.nodeType === Node.ELEMENT_NODE && no.tagName === 'EM') {
            finalizarFala();

            const linha = document.createElement('span');
            linha.className = 'caiextras-linha-narracao';
            linha.appendChild(no);
            fragmento.appendChild(linha);
            return;
        }

        nosDeFala.push(no);
    });

    finalizarFala();
    paragrafo.replaceChildren(fragmento);

    if (paragrafo.textContent !== textoOriginal) {
        paragrafo.replaceChildren(...nosOriginais);
        paragrafo.removeAttribute('data-caiextras-formatado');
        console.error('[C.AI-Extras] A formatação foi cancelada para preservar o texto original.');
        return;
    }

    paragrafo.dataset.caiextrasFormatado = '1';
}

export function formatarMensagens(raiz = document) {
    obterConteudos(raiz).forEach(paragrafo => {
        if (paragrafo.dataset.caiextrasFormatado) return;
        formatarParagrafo(paragrafo);
    });
}
