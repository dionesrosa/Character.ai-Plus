export function aplicarEstilos() {
    GM_addStyle(`
        .caiextras-linha-fala {
            display: block;
            margin: 6px 0;
        }

        .caiextras-linha-fala + .caiextras-linha-fala {
            margin-top: 16px;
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
}
