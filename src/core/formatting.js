export function limparFala(texto) {
    return texto
        .trim()
        .replace(/^[-–—]+\s*/, '')
        .replace(/^[\s*_]+/, '')
        .replace(/[\s*_]+$/, '')
        .trim();
}
