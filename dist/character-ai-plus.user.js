// ==UserScript==
// @name         Character.ai Plus
// @namespace    https://github.com/dionesrosa
// @version      1.0.11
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
      // src/index.js
      var consultaTodosSegura = (seletor, raiz = document) => {
        try {
          return Array.from(raiz.querySelectorAll(seletor));
        } catch (e) {
          return [];
        }
      };
      function limparFala(texto) {
        texto = texto.trim();
        texto = texto.replace(/^[-–—]+\s*/, "");
        texto = texto.replace(/^[\s*_]+/, "");
        texto = texto.replace(/[\s*_]+$/, "");
        return texto.trim();
      }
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
      function ocultarAnuncios() {
        try {
          const banners = consultaTodosSegura("button").forEach((banner) => {
            if (banner.dataset.caiextrasProcessado) return;
            banner.dataset.caiextrasProcessado = "1";
            const temTexto = banner.textContent.includes("Ocultar an\xFAncios");
            const temAriaLabel = banner.getAttribute("aria-label")?.includes("Ocultar an\xFAncios") || false;
            if (temTexto || temAriaLabel) {
              banner.closest("div.w-full")?.style.setProperty("display", "none", "important");
            }
          });
        } catch (erro) {
          console.error("[C.AI-Extras] Erro ao ocultar an\xFAncios:", erro);
        }
      }
      var fechandoModal = false;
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
        `).forEach((p) => {
          if (p.dataset.caiextrasFormatado) return;
          p.dataset.caiextrasFormatado = "1";
          const fragmento = document.createDocumentFragment();
          let falaAtual = "";
          const adicionarLinhaFala = (texto) => {
            const fala = limparFala(texto);
            if (!fala) return;
            const linha = document.createElement("span");
            linha.className = "caiextras-linha-fala";
            const destaque = document.createElement("strong");
            destaque.className = "caiextras-fala";
            destaque.textContent = `\u2014 ${fala}`;
            linha.appendChild(destaque);
            fragmento.appendChild(linha);
          };
          const limparFalaAtual = () => {
            if (!falaAtual) return;
            adicionarLinhaFala(falaAtual);
            falaAtual = "";
          };
          const adicionarNarracao = (texto) => {
            const narracao = limparFala(texto);
            if (!narracao) return;
            if (falaAtual) {
              limparFalaAtual();
            }
            const linha = document.createElement("span");
            linha.className = "caiextras-linha-narracao";
            const destaque = document.createElement("span");
            destaque.className = "caiextras-narracao";
            destaque.textContent = `(${narracao})`;
            linha.appendChild(destaque);
            fragmento.appendChild(linha);
          };
          const adicionarTexto = (texto) => {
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
          Array.from(p.childNodes).forEach((no) => {
            if (no.nodeType === Node.TEXT_NODE) {
              adicionarTexto(no.textContent);
              return;
            }
            if (no.nodeType !== Node.ELEMENT_NODE) return;
            if (no.tagName === "EM") {
              limparFalaAtual();
              adicionarNarracao(no.textContent);
              return;
            }
            if (no.tagName === "BR") {
              limparFalaAtual();
              return;
            }
            if (no.tagName === "LI" || no.tagName === "STRONG") {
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
      ocultarAnuncios();
      formatarMensagens();
      var observador = new MutationObserver((mutacoes) => {
        mutacoes.forEach((mutacao) => {
          let alvo = mutacao.target;
          if (mutacao.type === "characterData") {
            alvo = alvo.parentElement;
          }
          if (alvo instanceof Element) {
            const mensagem = alvo.closest(
              '[data-testid="completed-message"], [data-testid="streaming-message"]'
            );
            if (mensagem) {
              mensagem.querySelectorAll("[data-caiextras-formatado]").forEach((elemento) => {
                elemento.removeAttribute("data-caiextras-formatado");
              });
            }
          }
          mutacao.addedNodes.forEach((no) => {
            if (no.nodeType !== Node.ELEMENT_NODE) return;
            const mensagem = no.closest(
              '[data-testid="completed-message"], [data-testid="streaming-message"]'
            );
            if (mensagem) {
              mensagem.querySelectorAll("[data-caiextras-formatado]").forEach((elemento) => {
                elemento.removeAttribute("data-caiextras-formatado");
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
    })();
    
})();