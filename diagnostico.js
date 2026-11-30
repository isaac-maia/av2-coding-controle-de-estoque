function exibirNumero(valor) {
    console.log(typeof valor);
    return valor.toFixed(0);
}

// Chamada com texto ("5"): gera o TypeError, pois toFixed() só existe em number
try {
    console.log(exibirNumero("5"));
} catch (erro) {
    console.error(erro);
}

// Chamada com número (5): funciona normalmente
try {
    console.log(exibirNumero(5));
} catch (erro) {
    console.error(erro);
}
