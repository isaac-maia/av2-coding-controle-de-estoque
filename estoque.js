function dadosValidos(estoque, pedido) {
    return Number.isInteger(estoque) && estoque >= 0 &&
        Number.isInteger(pedido) && pedido > 0;
}




function podeAtenderPedido(estoque, pedido) {
    if (!dadosValidos(estoque, pedido)) {
        return "Quantidade inválida";
    }

    return pedido <= estoque;
}


function estoqueAposVenda(estoque, pedido) {
    if (!dadosValidos(estoque, pedido)) {
        return "Quantidade inválida";
    }

    if (pedido > estoque) {
        return "Estoque insuficiente";
    }

    const saldo = estoque - pedido;

    if (saldo < 2) {
        return "Estoque mínimo atingido";
    }

    return saldo;
}
function testar(entrada, esperado, obtido) {
    console.log("Entrada:", entrada);
    console.log("Esperado:", esperado);
    console.log("Obtido:", obtido);

    if (obtido === esperado) {
        console.log("PASSOU");
    } else {
        console.log("FALHOU");
    }

    console.log();
}

testar("podeAtenderPedido(10, 4)", true, podeAtenderPedido(10, 4));
testar("podeAtenderPedido(3, 4)", false, podeAtenderPedido(3, 4));
testar('podeAtenderPedido("10", 4)', "Quantidade inválida", podeAtenderPedido("10", 4));

testar("estoqueAposVenda(10, 4)", 6, estoqueAposVenda(10, 4));
testar("estoqueAposVenda(3, 4)", "Estoque insuficiente", estoqueAposVenda(3, 4));
testar("estoqueAposVenda(5, 4)", "Estoque mínimo atingido", estoqueAposVenda(5, 4));
testar("estoqueAposVenda(5, 3)", 2, estoqueAposVenda(5, 3));
testar("estoqueAposVenda(5, 5)", "Estoque mínimo atingido", estoqueAposVenda(5, 5));