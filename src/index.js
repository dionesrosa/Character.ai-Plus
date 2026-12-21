import { formatarMensagens } from './ui/messages.js';
import { aplicarEstilos } from './ui/styles.js';
import { iniciarMonitoramento } from './monitor/dom.js';

function iniciar() {
    aplicarEstilos();
    formatarMensagens();
    iniciarMonitoramento({
        aoAtualizar: formatarMensagens
    });
}

iniciar();
