export function aplicarEstilos() {
    GM_addStyle(`
        .caiextras-linha-fala {
            display: block;
            margin: 6px 0;
            font-weight: 600;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
        }

        .caiextras-linha-fala::before {
            content: "— ";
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
