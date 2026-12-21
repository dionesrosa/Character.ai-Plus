// ==UserScript==
// @name         Character.ai Plus
// @namespace    https://github.com/dionesrosa
// @version      1.0.12
// @description  Ajustes específicos para o Character.ai
// @author       Diones Souza
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAFEUlEQVR4nOxZS0gbWxiezGhi0mfM1GkaQx6EJpC22XURSiltaCmldOPCPjZpaAuFLkpLuQ3qIbgRdXEfQu/i3p1dFYSgIqJBVFB8gC5cBU00kSQmmYjPaK56Lmdopp2bSTqO4U4u3A9+mcn/n3++b85//jMHq7AiAACcTyQSP4VCoYbl5WUdTdPyTCaDF4svJzQazVFtbW3OZDJFzGbzF4qi2n0+36agwQCAKrfb/adWqz3AMAxWgul0ur88Hs8nAEDpF/jx40fqxo0bcakJFzOn07nm9Xp1vOS9Xq/WZrPtSk3yR2a327cBAHUFZeN0OhNSkxNqN2/ejObLifkTiUT+mJiYoASvMokxNjZWH4vFfmZuULeppAUr1PR6fQ4AcBpPJBLeeDxOSP1Wj4toNFqdSqXeEmq1+lMoFKqVmpAYkCRJEQRBtGcymaIbWiVDLper8HQ6LZeaiFjQNK2UyWQyCCGUmosoKBQKDK908na7HXv9+jVmsVgKfHnukrfEYqbVauHm5iaqEJhMJqFSqeT45XI5/Fe+LsXCZDJhZ86cYa4vXLiAXbx4kTdO8jddzBQKBZycnGRmYHh4GOI4XjADFS0gbxqNhvf3Y5fQuXPnylIaCKdOnRIcS9N0SX9R5Ujhmzdv4NzcHMzlcsxUrq+vw8HBQXj//v1jv8kHDx7AkZEReHR0xOSKRqOwo6MDXr9+Hc7OzjI2NDTExlssFvZ3ZMcqoUuXLsGZmRlYCp2dnYLJt7a2ssT/id3dXfYadZv8mKtXr3LiCIIQJgA5pqamOIN3dnZgPB5nZ+Lg4AA2NjYKIt/Q0MDJhYQEg0G4trZWIKYsAtxuN+dhAABYU1PD+CiKgm1tbfDJkyeCyKOdfmFhgc0XDofhtWvXWN+jR4/gxsZGeQWMjo6yg7q7u0/UQaxWK4eEy+UqiHn37p1oAbxd6PLly+x1T0+P4G7BB53u2xl8e3sbCwQCBTF+v190fl4BVVXfvq5P+q30fa79/X3efNlsVnR+XgGrq6vstcvlEp0cIR6Ps9cajQZzOBwFMbdv3z7RMwpqsqWlha071G2ePn3KWZTPnj2DDx8+5O02fr8fvn//nolDv1VXVzN1ncf09DSsq6tjx9hsNhiLxcq7iM+ePQsjkQhn8Pz8POzv74ehUIi539vbg/fu3eMQQWLzePz4Mev78OEDJxfaDAOBABwfH4fZbJbjK4sAZKjV8fXp79HX18fG3717l+NrampifejBvb29JXOVXQAyNNVdXV2cEkBYXFyEHo+Hs7WrVCq236MNz2w2c3KhUmpubobpdJqTa2BggNlTxAqQfb0pCYIgMKvViimVSiyZTGLRaJQ3Dh3xrly5ggWDQWxra4s3BnUllEulUmFLS0tYJpMRvXjlcjkmSEClAgmo6BOZEPwvQGr89wXIZDKpOYgG4o6r1eojqYmIhVqtPsRJksxJTUQsSJLcw41GY0RqImJhMBhCuNls/iI1EbEwGo2fcYqi2uvr6w+kJnNcGI3GHEmSvzE3z58///0k514p7NWrV+2sGgAAfuvWrRWpSQm1O3fuhAumBABQZ7fbt6Um9yNzOBybAAD+/+kBAM5/VSc5UT5DVQIAIEsuDlROL168+FWv1+ekJpw3tGBfvnzZwce36HcEAOB0KpV6Gw6HG1dWVgw0Tdek02ni8PCw5As4KdDhiSTJQ7RJGQyGZZPJ9JkkyV98Pt8uX/zfAQAA//8HPtZu/0xTBAAAAABJRU5ErkJggg==
// @homepageURL  https://github.com/dionesrosa/Character.ai-Plus
// @supportURL   https://github.com/dionesrosa/Character.ai-Plus/issues
// @updateURL    https://raw.githubusercontent.com/dionesrosa/Character.ai-Plus/main/dist/character-ai-plus.user.js
// @downloadURL  https://raw.githubusercontent.com/dionesrosa/Character.ai-Plus/main/dist/character-ai-plus.user.js
// @match        *://character.ai/*
// @grant        GM_addStyle
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function() {
    'use strict';

    (() => {
      // src/config/selectors.js
      var MESSAGE_SELECTOR = '[data-testid="completed-message"], [data-testid="streaming-message"]';
      var MESSAGE_CONTENT_SELECTOR = `
        [data-testid="completed-message"] p,
        [data-testid="streaming-message"] p,
        [data-testid="completed-message"] li,
        [data-testid="streaming-message"] li
    `;
      var AD_BUTTON_SELECTOR = "button";
      var AD_LABEL = "Ocultar an\xFAncios";
      var CLOSE_MODAL_SELECTOR = 'button[aria-label="Fechar"]';
      var DIALOG_SELECTOR = '[role="dialog"]';
    
      // src/ui/ads.js
      function ocultarAnuncios() {
        try {
          document.querySelectorAll(AD_BUTTON_SELECTOR).forEach((botao) => {
            if (botao.dataset.caiextrasProcessado) return;
            botao.dataset.caiextrasProcessado = "1";
            const temTexto = botao.textContent.includes(AD_LABEL);
            const temAriaLabel = botao.getAttribute("aria-label")?.includes(AD_LABEL) || false;
            if (temTexto || temAriaLabel) {
              const container = botao.closest("div.w-full");
              if (!container) return;
              const contemMensagem = container.matches(MESSAGE_SELECTOR) || Boolean(container.closest(MESSAGE_SELECTOR)) || Boolean(container.querySelector(MESSAGE_SELECTOR));
              if (contemMensagem) {
                botao.style.setProperty("display", "none", "important");
              } else {
                container.style.setProperty("display", "none", "important");
              }
            }
          });
        } catch (erro) {
          console.error("[C.AI-Extras] Erro ao ocultar an\xFAncios:", erro);
        }
      }
    
      // src/ui/modal.js
      var fechandoModal = false;
      function fecharModal() {
        if (fechandoModal) return;
        fechandoModal = true;
        let tentativas = 0;
        const timer = setInterval(() => {
          const dialog = document.querySelector(DIALOG_SELECTOR);
          if (dialog && (dialog.matches(MESSAGE_SELECTOR) || dialog.querySelector(MESSAGE_SELECTOR))) {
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
    
      // src/ui/messages.js
      function obterConteudos(raiz) {
        if (raiz instanceof Element && raiz.matches(MESSAGE_CONTENT_SELECTOR)) {
          return [raiz];
        }
        return Array.from(raiz.querySelectorAll(MESSAGE_CONTENT_SELECTOR));
      }
      function isLinhaFormatada(no) {
        return no.nodeType === Node.ELEMENT_NODE && (no.classList.contains("caiextras-linha-fala") || no.classList.contains("caiextras-linha-narracao"));
      }
      function criarLinhaFala(nos, fragmento) {
        const texto = nos.map((no) => no.textContent || "").join("");
        if (!texto.trim()) {
          nos.forEach((no) => fragmento.appendChild(no));
          return;
        }
        const linha = document.createElement("span");
        linha.className = "caiextras-linha-fala";
        if (/^[-–—]/.test(texto.trimStart())) {
          linha.dataset.caiextrasPrefix = "true";
        }
        nos.forEach((no) => linha.appendChild(no));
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
        nosOriginais.forEach((no) => {
          if (isLinhaFormatada(no)) {
            finalizarFala();
            fragmento.appendChild(no);
            return;
          }
          if (no.nodeType === Node.ELEMENT_NODE && no.tagName === "BR") {
            finalizarFala();
            fragmento.appendChild(no);
            return;
          }
          if (no.nodeType === Node.ELEMENT_NODE && no.tagName === "EM") {
            finalizarFala();
            const linha = document.createElement("span");
            linha.className = "caiextras-linha-narracao";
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
          paragrafo.removeAttribute("data-caiextras-formatado");
          console.error("[C.AI-Extras] A formata\xE7\xE3o foi cancelada para preservar o texto original.");
          return;
        }
        paragrafo.dataset.caiextrasFormatado = "1";
      }
      function formatarMensagens(raiz = document) {
        obterConteudos(raiz).forEach((paragrafo) => {
          if (paragrafo.dataset.caiextrasFormatado) return;
          formatarParagrafo(paragrafo);
        });
      }
    
      // src/ui/styles.js
      function aplicarEstilos() {
        GM_addStyle(`
            .caiextras-linha-fala {
                display: block;
                margin: 6px 0;
                font-weight: 600;
                white-space: pre-wrap;
                overflow-wrap: anywhere;
            }
    
            .caiextras-linha-fala::before {
                content: "\u2014 ";
            }
    
            .caiextras-linha-fala[data-caiextras-prefix="true"]::before {
                content: "";
            }
    
            .caiextras-linha-fala + .caiextras-linha-fala {
                margin-top: 16px;
            }
    
            .caiextras-linha-narracao {
                display: block;
                margin: 6px 0;
                white-space: pre-wrap;
                overflow-wrap: anywhere;
            }
    
            .caiextras-linha-narracao {
                color: #ff8ac7;
                font-style: italic;
                opacity: .9;
            }
    
            .caiextras-linha-fala em {
                color: #ff8ac7;
                opacity: .9;
            }
    
            .caiextras-linha-narracao::before {
                content: "(";
            }
    
            .caiextras-linha-narracao::after {
                content: ")";
            }
    
            [data-testid="completed-message"] ul,
            [data-testid="streaming-message"] ul {
                list-style: none !important;
                padding-left: 0 !important;
                margin: 0 !important;
            }
        `);
      }
    
      // src/monitor/dom.js
      function obterMensagem(no) {
        const elemento = no instanceof Element ? no : no.parentElement;
        if (!(elemento instanceof Element)) return null;
        return elemento.matches(MESSAGE_SELECTOR) ? elemento : elemento.closest(MESSAGE_SELECTOR);
      }
      function adicionarMensagens(no, mensagens) {
        if (!(no instanceof Element)) return;
        const mensagem = obterMensagem(no);
        if (mensagem) {
          mensagens.add(mensagem);
          return;
        }
        no.querySelectorAll(MESSAGE_SELECTOR).forEach((item) => mensagens.add(item));
      }
      function invalidarFormatacao(mensagem) {
        mensagem.querySelectorAll("[data-caiextras-formatado]").forEach((elemento) => {
          elemento.removeAttribute("data-caiextras-formatado");
        });
      }
      function iniciarMonitoramento({
        aoAtualizarMensagem,
        aoAtualizarAnuncios,
        aoFecharModal
      }) {
        let agendado = false;
        const mensagensPendentes = /* @__PURE__ */ new Set();
        let atualizarAnuncios = false;
        let fecharModalPendente = false;
        const detectarAtualizacaoDeInterface = (no) => {
          const elemento = no instanceof Element ? no : no.parentElement;
          if (!(elemento instanceof Element)) return;
          if (elemento.matches(AD_BUTTON_SELECTOR) || elemento.querySelector(AD_BUTTON_SELECTOR)) {
            atualizarAnuncios = true;
          }
          const dialogo = elemento.matches(DIALOG_SELECTOR) ? elemento : elemento.closest(DIALOG_SELECTOR) || elemento.querySelector(DIALOG_SELECTOR);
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
        const observador = new MutationObserver((mutacoes) => {
          mutacoes.forEach((mutacao) => {
            if (mutacao.type === "characterData") {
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
            mutacao.addedNodes.forEach((no) => {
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
    
      // src/index.js
      function iniciar() {
        aplicarEstilos();
        ocultarAnuncios();
        formatarMensagens();
        iniciarMonitoramento({
          aoAtualizarMensagem: formatarMensagens,
          aoAtualizarAnuncios: ocultarAnuncios,
          aoFecharModal: fecharModal
        });
      }
      iniciar();
    })();
    
})();