import { ocultarAnuncios } from './ui/ads.js';
import { fecharModal } from './ui/modal.js';
import { formatarMensagens } from './ui/messages.js';
import { aplicarEstilos } from './ui/styles.js';
import { iniciarMonitoramento } from './monitor/dom.js';

function iniciar() {
    aplicarEstilos();
    ocultarAnuncios();
    formatarMensagens();
    iniciarMonitoramento({
        aoAtualizar: () => {
            ocultarAnuncios();
            formatarMensagens();
            fecharModal();
        }
    });
}

iniciar();
