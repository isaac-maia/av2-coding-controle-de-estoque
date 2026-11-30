## Etapa 1 — Diagnóstico

Executei `node diagnostico.js` com o `catch` vazio e o terminal não mostrou nada.
Isso aconteceu porque `"5".toFixed(0)` lança um erro, o `catch` captura esse erro
e, como o bloco estava vazio, o erro foi descartado sem aparecer na tela. O erro
existia, mas a execução ficou silenciosa.

Depois que adicionei `console.error(erro)` dentro do `catch`, apareceu a mensagem
`TypeError: valor.toFixed is not a function`. A pilha de erro apontou para a linha
`return valor.toFixed(0);`, dentro de `exibirNumero`.

Com `console.log(typeof valor)`, vi que `"5"` é uma `string` e `5` é um `number`.
A causa do erro é que `toFixed()` só existe em números, e eu tentei usá-lo em um texto.

**Consulta à IA:** enviei à IA o código de `diagnostico.js` e a mensagem
`TypeError: valor.toFixed is not a function`, pedindo uma hipótese para a causa.
Não guardei a resposta da primeira consulta. Por isso refiz a pergunta depois, com o
mesmo código e a mesma mensagem, e a IA respondeu que o valor recebido era o texto
`"5"` (uma `string`) e não o número `5`. Como `toFixed()` é um método de números,
chamá-lo em um texto gera esse `TypeError`. Ela também apontou que o `catch` vazio
escondia o erro e sugeriu conferir o tipo com `typeof` e, se necessário, validar ou
converter o valor antes de usá-lo.

Evidência que usei para avaliar a hipótese: `console.log(typeof valor)` mostrou
`string` para `"5"` e `number` para `5`, e a chamada com `5` funcionou normalmente.
Isso confirmou que o problema era o tipo do dado. Essa mesma ideia levou à validação
com `Number.isInteger` na Etapa 2.

## Etapa 2 — Primeira versão do controle de estoque

Executei `node estoque.js` para testar as funções `podeAtenderPedido` e
`estoqueAposVenda`. O terminal mostrou os seguintes resultados, na ordem dos testes:

```text
true
false
Quantidade inválida
6
Estoque insuficiente
1
```

As três primeiras linhas mostram um pedido que pode ser atendido, um pedido maior
que o estoque e um estoque informado como texto (`"10"`), que foi rejeitado.

Nas três últimas linhas, a função calculou que sobrariam 6 unidades, identificou
um caso de estoque insuficiente e retornou o saldo de 1 unidade para
`estoqueAposVenda(5, 4)`.

O saldo de 1 unidade era o resultado esperado nessa versão, porque a regra de
estoque mínimo ainda não tinha sido implementada. Guardei esse resultado para
comparar com a saída do mesmo teste após a mudança.

## Etapa 3 — Refatoração

A validação das quantidades estava repetida nas duas funções. Extraí esse trecho
para a função auxiliar `dadosValidos(estoque, pedido)`, que devolve `true` ou `false`:

```js
function dadosValidos(estoque, pedido) {
    return Number.isInteger(estoque) && estoque >= 0 &&
        Number.isInteger(pedido) && pedido > 0;
}
```

Passei a chamá-la nas duas funções, e a mensagem `"Quantidade inválida"` continua
a mesma. Rodei os mesmos seis testes e confirmei que os resultados foram iguais
aos da primeira versão.

## Etapa 4 — Estoque mínimo

Antes da alteração, testei `estoqueAposVenda(5, 4)` esperando
`"Estoque mínimo atingido"`. A função retornou `1` e o teste exibiu `FALHOU`.

Adicionei uma condição para retornar `"Estoque mínimo atingido"` quando
o saldo após a venda for menor que duas unidades. Rodei o mesmo teste
e o terminal exibiu `PASSOU`.

| Teste | Antes da regra | Depois da regra |
|---|---|---|
| `estoqueAposVenda(5, 4)` | `1` | `"Estoque mínimo atingido"` |
| `estoqueAposVenda(5, 3)` | `2` | `2` |
| `estoqueAposVenda(3, 4)` | `"Estoque insuficiente"` | `"Estoque insuficiente"` |

Também conferi que `estoqueAposVenda(5, 3)` continua retornando `2` e que
`estoqueAposVenda(3, 4)` continua retornando `"Estoque insuficiente"`.

## Etapa 5 — Testes finais e sugestão da IA

Executei `node estoque.js` e os oito testes passaram. Em cada teste,
o terminal mostrou a entrada, o resultado esperado e o resultado obtido.

A IA sugeriu testar `estoqueAposVenda(5, 5)`. Calculei que o saldo seria de
zero unidades. Como esse saldo é menor que dois, o resultado esperado era
`"Estoque mínimo atingido"`.

Depois executei o teste, e o terminal mostrou `"Estoque mínimo atingido"`
como valor obtido e exibiu `PASSOU`, confirmando o resultado esperado.

## Principais dificuldades

A parte mais difícil foi a lógica. Foi preciso pensar no sistema inteiro antes de
escrever o código: quais entradas são válidas, o que cada função devolve em cada caso
(verdadeiro/falso, número ou mensagem) e como a regra do estoque mínimo muda o
resultado de `estoqueAposVenda` sem mudar o de `podeAtenderPedido`.

Testar casos como `estoqueAposVenda(5, 5)`, em que o saldo é zero, ajudou a conferir
se a regra do estoque mínimo estava completa.
