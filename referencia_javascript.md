# Referência de JavaScript (fundamentos)

Material de consulta baseado na documentação da **MDN** (developer.mozilla.org/pt-BR),
reorganizado para quem está começando. Cada seção termina com o link da página original.

> **Dica de leitura no VS Code:** com este arquivo aberto, aperte `Ctrl + Shift + V` para ver
> a versão formatada. Para pular entre seções, use `Ctrl + Shift + O` e digite o nome da seção.

---

## Sumário

1. [Atalhos e terminal](#1-atalhos-e-terminal)
2. [Comentários e ponto e vírgula](#2-comentários-e-ponto-e-vírgula)
3. [Variáveis: let e const](#3-variáveis-let-e-const)
4. [Tipos de dados](#4-tipos-de-dados)
5. [typeof](#5-typeof)
6. [Números](#6-números)
7. [Convertendo texto em número](#7-convertendo-texto-em-número)
8. [NaN: "não é um número"](#8-nan-não-é-um-número)
9. [Textos (strings)](#9-textos-strings)
10. [Operadores aritméticos e de atribuição](#10-operadores-aritméticos-e-de-atribuição)
11. [Operadores de comparação](#11-operadores-de-comparação)
12. [Operadores lógicos: && || !](#12-operadores-lógicos----)
13. [Verdadeiro e falso disfarçados (truthy e falsy)](#13-verdadeiro-e-falso-disfarçados-truthy-e-falsy)
14. [if / else if / else](#14-if--else-if--else)
15. [Operador ternário](#15-operador-ternário)
16. [switch](#16-switch)
17. [while](#17-while)
18. [do...while](#18-dowhile)
19. [for](#19-for)
20. [break e continue](#20-break-e-continue)
21. [Funções](#21-funções)
22. [Arrays (listas)](#22-arrays-listas)
23. [Objetos](#23-objetos)
24. [Math: funções matemáticas prontas](#24-math-funções-matemáticas-prontas)
25. [console.log e amigos](#25-consolelog-e-amigos)
26. [Entrada do usuário no Node: prompt-sync](#26-entrada-do-usuário-no-node-prompt-sync)
27. [Escopo: onde uma variável existe](#27-escopo-onde-uma-variável-existe)
28. [Lendo mensagens de erro](#28-lendo-mensagens-de-erro)
29. [Armadilhas clássicas](#29-armadilhas-clássicas)

---

## 1. Atalhos e terminal

### VS Code
| Atalho | O que faz |
|---|---|
| `Ctrl + S` | Salvar (o Node roda o que está **salvo**, não o que está na tela) |
| `Ctrl + '` | Abrir/fechar o terminal |
| `Ctrl + J` | Mostrar/esconder o painel de baixo inteiro |
| `Ctrl + B` | Mostrar/esconder a barra lateral de arquivos (ganha espaço) |
| `Ctrl + =` / `Ctrl + -` | Aumentar / diminuir o zoom de tudo |
| `Ctrl + Espaço` | Mostrar sugestões e snippets |
| `Ctrl + Shift + P` | Paleta de comandos (ex.: "Insert Snippet", "Reload Window") |
| `Ctrl + /` | Comentar / descomentar a linha |
| `Alt + ↑` / `Alt + ↓` | Mover a linha para cima / para baixo |
| `Shift + Alt + F` | Formatar o arquivo (arruma recuos) |
| `Ctrl + Z` | Desfazer |
| `Ctrl + Tab` | Alternar entre abas abertas |
| `Ctrl + Shift + V` | Ver um arquivo `.md` formatado |

Um ● na aba no lugar do × indica que há alterações **não salvas**.

### Terminal
| Comando / tecla | O que faz |
|---|---|
| `node arquivo.js` | Roda o arquivo com o Node |
| `node` (sozinho) | Abre o modo interativo: digite uma linha de JS e veja o resultado na hora. Saia com `Ctrl + C` duas vezes |
| `↑` | Traz de volta o último comando digitado |
| `Ctrl + C` | Interrompe o programa que está rodando (essencial num laço infinito) |
| `cls` | Limpa a tela |
| `chcp 65001` | Faz o terminal do Windows aceitar acentos |

---

## 2. Comentários e ponto e vírgula

```js
// Comentário de uma linha: o JavaScript ignora tudo depois das duas barras.

/*
   Comentário de várias linhas.
   Bom para explicar um bloco inteiro.
*/

let idade = 30;   // o ; marca o fim de uma instrução
```

O `;` é opcional na maioria dos casos, mas usá-lo sempre evita surpresas. Escolha um estilo e mantenha.

---

## 3. Variáveis: let e const

Uma variável é uma **caixa com etiqueta** onde se guarda um valor.

```js
let pontos = 10;      // let: o valor PODE ser trocado depois
pontos = 15;          // ok

const pi = 3.14;      // const: o valor NÃO pode ser trocado
pi = 3;               // ERRO: TypeError: Assignment to constant variable.

const cor;            // ERRO: const precisa receber valor na hora em que nasce
let fruta;            // ok: let pode nascer vazio (valor undefined)
fruta = "maçã";
```

**Regra para escolher:** pergunte "esse valor vai ser **trocado** durante a execução?"
Se sim, use `let`. Se não, use `const`. Na dúvida, comece com `const`; se o Node reclamar, reveja a decisão.

**Nomes de variáveis:**
- podem ter letras, números, `_` e `$`, mas **não podem começar com número**;
- maiúsculas e minúsculas fazem diferença: `nome` e `Nome` são caixas diferentes;
- convenção: *camelCase*, com a primeira palavra minúscula e as demais começando com maiúscula: `precoTotal`, `nomeDoCliente`;
- não use palavras reservadas como nome: `if`, `let`, `const`, `while`, `function`...

`var` é a forma antiga de declarar variáveis. Ela ainda aparece em códigos velhos, mas evite usar.

MDN: [let](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/let) · [const](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/const)

---

## 4. Tipos de dados

| Tipo | Exemplos | O que é |
|---|---|---|
| `string` | `"Ana"`, `'olá'`, `` `oi` ``, `"42"` | texto, sempre entre aspas |
| `number` | `42`, `-7`, `3.14`, `NaN` | número (inteiro ou decimal) |
| `boolean` | `true`, `false` | verdadeiro ou falso |
| `undefined` | `undefined` | "ainda não recebeu valor" |
| `null` | `null` | "vazio de propósito" |
| `object` | `{ nome: "Ana" }`, `[1, 2, 3]` | estruturas que agrupam valores |

**Importante:** `42` é número; `"42"` é **texto** que se parece com número. Visualmente
o `console.log` mostra os dois igual, mas para o JavaScript são coisas diferentes.

MDN: [Tipos e estruturas de dados](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Data_structures)

---

## 5. typeof

`typeof` é uma **lupa**: diz qual é o tipo de um valor. Devolve o nome do tipo como texto.

```js
typeof "olá"        // "string"
typeof "42"         // "string"   ← parece número, mas é texto
typeof 42           // "number"
typeof NaN          // "number"   ← curiosidade: "não é um número" é do tipo número!
typeof true         // "boolean"
typeof undefined    // "undefined"
typeof null         // "object"   ← erro histórico da linguagem, nunca foi corrigido
typeof [1, 2]       // "object"
```

Uso principal para iniciantes: **diagnóstico**. Quando um resultado parece estranho,
coloque um `console.log(typeof algumaVariavel)` para ver o que está realmente guardado lá.
Depois de entender o problema, apague a linha.

MDN: [typeof](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/typeof)

---

## 6. Números

```js
let inteiro = 1500;
let decimal = 7.5;        // o separador decimal é o PONTO
let negativo = -20;
```

⚠️ **Não existe separador de milhar.** `1.000` em JavaScript é **um** (1,000 em português),
não mil. Escreva `1000`. Se quiser facilitar a leitura, use `_`: `1_000_000`.

```js
(3.14159).toFixed(2)              // "3.14"      ← arredonda e devolve TEXTO
(1500).toLocaleString("pt-BR")    // "1.500"     ← formata para exibir, devolve TEXTO
0.1 + 0.2                         // 0.30000000000000004 (limitação de todo computador)

Number.isInteger(5)               // true
Number.isInteger(5.5)             // false
```

MDN: [Number](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Number)

---

## 7. Convertendo texto em número

Tudo o que o usuário digita chega como **texto**. Para fazer contas ou comparações seguras, converta.

| Função | `"42"` | `"3.5"` | `"3,5"` | `"12px"` | `"abc"` | `""` (vazio) | `"  7  "` |
|---|---|---|---|---|---|---|---|
| `Number(x)` | 42 | 3.5 | NaN | NaN | NaN | **0** | 7 |
| `parseInt(x)` | 42 | 3 | 3 | 12 | NaN | NaN | 7 |
| `parseFloat(x)` | 42 | 3.5 | 3 | 12 | NaN | NaN | 7 |

Como ler a tabela:
- `Number` é **rigoroso**: ou o texto inteiro é um número, ou o resultado é `NaN`. Exceção: texto vazio vira `0`.
- `parseInt` e `parseFloat` são **tolerantes**: leem do começo até encontrar algo que não é número e ignoram o resto. `parseInt` descarta a parte decimal.
- A **vírgula** não é entendida como decimal: `"3,5"` não vira 3,5.

O caminho contrário, número para texto: `String(42)` → `"42"`.

MDN: [Number()](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Number/Number) · [parseInt](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/parseInt) · [parseFloat](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/parseFloat)

---

## 8. NaN: "não é um número"

`NaN` (*Not a Number*) é o resultado de uma conversão ou conta que não deu certo.

```js
Number("banana")    // NaN
0 / 0               // NaN
"abc" * 2           // NaN
```

Três comportamentos estranhos que você **precisa** conhecer:

```js
// 1. Qualquer comparação com NaN dá false. NaN não é maior, nem menor, nem igual a nada.
NaN < 10      // false
NaN > 10      // false
NaN === 10    // false

// 2. NaN não é igual nem a ele mesmo!
NaN === NaN   // false

// 3. Por isso, para saber se algo é NaN, existe uma função própria:
Number.isNaN(NaN)              // true
Number.isNaN(Number("pera"))   // true
Number.isNaN(Number("8"))      // false
```

Existe também a versão antiga, `isNaN(x)`, sem o `Number.` na frente. Ela tenta converter
o valor antes de testar, por isso `isNaN("abc")` dá `true` e `Number.isNaN("abc")` dá `false`
("abc" é um texto, não o valor NaN). Prefira `Number.isNaN` e converta antes, você mesmo.

MDN: [NaN](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/NaN) · [Number.isNaN](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Number/isNaN)

---

## 9. Textos (strings)

```js
let a = "aspas duplas";
let b = 'aspas simples';      // mesma coisa
let c = `crase (template)`;   // permite inserir variáveis, veja abaixo
```

### Juntando textos

```js
let cidade = "Ouro Preto";
let estado = "MG";

// Concatenação com + (cuidado com os espaços!)
"Moro em " + cidade + ", " + estado      // "Moro em Ouro Preto, MG"
"Moro em" + cidade                        // "Moro emOuro Preto"  ← faltou espaço

// Template string: crase + ${ }. Mais fácil de ler.
`Moro em ${cidade}, ${estado}`           // "Moro em Ouro Preto, MG"
`2 + 3 = ${2 + 3}`                       // "2 + 3 = 5"  ← aceita contas dentro
```

### Ferramentas prontas

```js
let frase = "  Olá, Mundo  ";

frase.length                // 14  (quantidade de caracteres, conta os espaços)
frase.trim()                // "Olá, Mundo"   (remove espaços das pontas)
frase.toUpperCase()         // "  OLÁ, MUNDO  "
frase.toLowerCase()         // "  olá, mundo  "
frase.includes("Mundo")     // true
"banana".replace("a", "o")  // "bonana"  (troca só a primeira ocorrência)
"banana".replaceAll("a","o")// "bonono"
"Lisboa".slice(0, 3)        // "Lis"  (do índice 0 até antes do 3)
"Lisboa"[0]                 // "L"    (primeiro caractere: a contagem começa em 0)
"a,b,c".split(",")          // ["a", "b", "c"]
```

Nenhuma dessas ferramentas altera o texto original: elas **devolvem um texto novo**.
Para guardar o resultado, atribua: `frase = frase.trim();`

MDN: [String](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/String) · [Template strings](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Template_literals)

---

## 10. Operadores aritméticos e de atribuição

```js
7 + 2    // 9   soma
7 - 2    // 5   subtração
7 * 2    // 14  multiplicação
7 / 2    // 3.5 divisão
7 % 2    // 1   resto da divisão (útil para saber se é par: n % 2 === 0)
7 ** 2   // 49  potência
```

⚠️ O `+` com texto **junta** em vez de somar. Os outros operadores convertem para número:

```js
"5" + 2    // "52"  (juntou)
"5" - 2    // 3     (subtraiu)
"5" * 2    // 10
```

### Atribuição

```js
let total = 10;
total = total + 5;   // 15
total += 5;          // 20  (atalho para total = total + 5)
total -= 3;          // 17
total *= 2;          // 34
total /= 2;          // 17
total++;             // 18  (soma 1)
total--;             // 17  (subtrai 1)
```

⚠️ `=` **guarda** um valor. `===` **compara** dois valores. Não confunda.

MDN: [Expressões e operadores](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Expressions_and_operators)

---

## 11. Operadores de comparação

Toda comparação devolve `true` ou `false`.

| Operador | Significa | Exemplo | Resultado |
|---|---|---|---|
| `===` | igual (valor **e** tipo) | `5 === 5` | true |
| `!==` | diferente | `5 !== 3` | true |
| `<` | menor que | `3 < 3` | false |
| `<=` | menor **ou igual** | `3 <= 3` | true |
| `>` | maior que | `4 > 3` | true |
| `>=` | maior **ou igual** | `3 >= 3` | true |

### `===` x `==`

```js
5 === "5"   // false  → tipos diferentes (número x texto)
5 == "5"    // true   → o == converte antes de comparar (fonte de bugs)
```

Use **sempre** `===` e `!==`.

### Comparando texto com número

Com `<`, `>`, `<=`, `>=`, o JavaScript converte o texto em número sozinho:
`"1500" < 2000` dá `true`. Funciona "por sorte". Se o texto não for numérico,
a conversão vira `NaN` e todas as comparações dão `false` (veja a seção 8).
Converter explicitamente com `Number()` é mais seguro e mais claro.

### Pensando em intervalos: a reta numérica

```
   x < 5         x <= 5        x > 5         x >= 5
●●●●○          ●●●●●          ○●●●●         ●●●●●
   ←── 5 ──→      ←── 5 ──→      ←── 5 ──→     ←── 5 ──→
(5 fica fora)  (5 fica dentro) (5 fica fora)  (5 fica dentro)
```

Sempre teste o **número exato da fronteira** (5, neste exemplo) e os vizinhos (4 e 6).

MDN: [Operadores de comparação](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Expressions_and_operators#operadores_de_comparação)

---

## 12. Operadores lógicos: && || !

Servem para **combinar** condições.

| Operador | Nome | Resultado `true` quando... |
|---|---|---|
| `&&` | E | **as duas** condições são verdadeiras |
| `\|\|` | OU | **pelo menos uma** é verdadeira |
| `!` | NÃO | inverte: `!true` é `false` |

```js
let idade = 25;
let temCarteira = true;

idade >= 18 && temCarteira      // true   (pode dirigir)
idade < 12 || idade >= 65       // false  (meia-entrada?)
!temCarteira                    // false

// Faixa de valores: "entre 10 e 20, inclusive"
idade >= 10 && idade <= 20      // false
```

⚠️ Não é possível escrever `10 <= idade <= 20` como na matemática. O JavaScript não
entende assim e o resultado sai errado sem avisar. Use `&&`.

**Curto-circuito:** em `A && B`, se `A` for falso, `B` nem é avaliado. Em `A || B`,
se `A` for verdadeiro, `B` nem é avaliado.

MDN: [Operadores lógicos](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Expressions_and_operators#operadores_lógicos)

---

## 13. Verdadeiro e falso disfarçados (truthy e falsy)

Quando um valor que não é `true`/`false` aparece numa condição, o JavaScript o trata como um deles.

**Contam como falso** (falsy), e só estes: `false`, `0`, `""` (texto vazio), `null`, `undefined`, `NaN`.

**Todo o resto conta como verdadeiro** (truthy), inclusive `"0"`, `" "` (texto com espaço) e `"false"`.

```js
let apelido = "";
if (apelido) {
    console.log("Tem apelido");
} else {
    console.log("Sem apelido");   // ← este roda, porque "" é falsy
}
```

MDN: [Falsy](https://developer.mozilla.org/pt-BR/docs/Glossary/Falsy) · [Truthy](https://developer.mozilla.org/pt-BR/docs/Glossary/Truthy)

---

## 14. if / else if / else

Estrutura de **decisão**: escolhe **um** caminho. Roda **uma vez**.

```js
if (condição) {
    // roda se a condição for verdadeira
}
```

```js
if (condição) {
    // roda se for verdadeira
} else {
    // roda se for falsa
}
```

```js
let nota = 7.5;
let conceito;

if (nota >= 9) {
    conceito = "A";
} else if (nota >= 7) {
    conceito = "B";
} else if (nota >= 5) {
    conceito = "C";
} else {
    conceito = "D";
}
// conceito é "B"
```

**Regras da sintaxe:**
- a condição vai sempre **entre parênteses** `( )`;
- o bloco vai entre **chaves** `{ }`;
- `else` não tem condição, porque ele pega "todo o resto";
- não há `;` depois do `)` do `if`. Se houver, o bloco roda sempre (bug silencioso).

**Como a cadeia funciona: o corredor de portas.** O JavaScript testa as condições
**de cima para baixo** e entra na **primeira** verdadeira. As de baixo nem são testadas.
Por isso, quem chega no segundo teste já falhou no primeiro, e a ordem das condições importa.

MDN: [if...else](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/if...else)

---

## 15. Operador ternário

Um `if/else` de uma linha que **devolve um valor**:

```js
// condição ? valorSeVerdadeiro : valorSeFalso
let idade = 20;
let tipo = idade >= 18 ? "adulto" : "menor";   // "adulto"
```

Ótimo para escolhas simples. Para escolhas com muitos caminhos, prefira `if/else if`, que é mais legível.

MDN: [Operador condicional](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Operators/Conditional_operator)

---

## 16. switch

Compara **um valor** com vários casos **exatos** (usa `===`).

```js
let dia = 3;
let nomeDoDia;

switch (dia) {
    case 1:
        nomeDoDia = "Domingo";
        break;
    case 2:
        nomeDoDia = "Segunda";
        break;
    case 3:
        nomeDoDia = "Terça";
        break;
    default:
        nomeDoDia = "Outro dia";   // como o else
}
```

⚠️ Sem o `break`, a execução "escorrega" para o caso seguinte.
O `switch` serve para valores exatos. Para faixas (maior que, menor que), use `if/else if`.

MDN: [switch](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/switch)

---

## 17. while

Estrutura de **repetição**: repete um bloco **enquanto** a condição for verdadeira.

```js
while (condição) {
    // repete enquanto a condição for verdadeira
}
```

```js
let contagem = 3;

while (contagem > 0) {
    console.log(contagem);
    contagem--;              // ← muda a variável da condição
}
console.log("Lançar!");
// Mostra: 3, 2, 1, Lançar!
```

**Como pensar um laço** (responda antes de escrever):
1. **O que** se repete?
2. **Até quando?** Qual condição mantém o laço rodando?
3. **O que muda** a cada volta para que, em algum momento, a condição fique falsa?

⚠️ **Laço infinito:** se nada dentro do bloco muda a condição, ela nunca fica falsa e o
programa não para. Interrompa com `Ctrl + C` no terminal.

A condição é testada **antes** de cada volta. Se for falsa logo de início, o bloco não roda nenhuma vez.

MDN: [while](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/while)

---

## 18. do...while

Igual ao `while`, mas testa a condição **depois** de cada volta. Por isso, o bloco roda **pelo menos uma vez**.

```js
let dado;

do {
    dado = Math.floor(Math.random() * 6) + 1;   // sorteia de 1 a 6
    console.log("Tirei " + dado);
} while (dado !== 6);

console.log("Saiu o 6!");
```

Repare no `;` depois do `while (...)` final: no `do...while`, ele é obrigatório.

MDN: [do...while](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/do...while)

---

## 19. for

Repetição com contador, para quando você sabe **quantas vezes** quer repetir.

```js
//  início      ; condição ; passo
for (let i = 1; i <= 5; i++) {
    console.log("Volta " + i);
}
// Volta 1, Volta 2, ..., Volta 5
```

As três partes:
1. **início**: roda uma vez, antes de tudo;
2. **condição**: testada antes de cada volta;
3. **passo**: roda no fim de cada volta.

`for...of` percorre os itens de uma lista (veja Arrays, seção 22):

```js
const frutas = ["maçã", "pera", "uva"];
for (const fruta of frutas) {
    console.log(fruta);
}
```

MDN: [for](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/for) · [for...of](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/for...of) · [Guia de laços](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Loops_and_iteration)

---

## 20. break e continue

```js
for (let i = 1; i <= 10; i++) {
    if (i === 3) continue;   // pula o resto DESTA volta e vai para a próxima
    if (i === 6) break;      // sai do laço de vez
    console.log(i);
}
// Mostra: 1, 2, 4, 5
```

Use com moderação. Uma condição de laço bem escrita costuma dispensar o `break`.

MDN: [break](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/break) · [continue](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/continue)

---

## 21. Funções

Uma função é uma **receita com nome**: você escreve uma vez e usa quantas vezes quiser.

```js
// ESCREVER a receita (declarar)
function calcularArea(largura, altura) {   // largura e altura são os "ingredientes" (parâmetros)
    return largura * altura;               // return devolve o resultado e encerra a função
}

// USAR a receita (chamar)
let sala = calcularArea(4, 5);     // 20
let quarto = calcularArea(3, 3);   // 9
```

- **Parâmetros:** os nomes entre parênteses na declaração (`largura`, `altura`).
- **Argumentos:** os valores passados na chamada (`4`, `5`).
- **`return`:** o valor que a chamada "vira". Sem `return`, a função devolve `undefined`.
- Uma função só roda quando é **chamada**. Declarar não executa nada.

Forma curta (*arrow function*), que você verá em códigos alheios:

```js
const dobro = (n) => n * 2;
dobro(7);   // 14
```

MDN: [Funções (guia)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Functions)

---

## 22. Arrays (listas)

Uma lista ordenada de valores.

```js
const cores = ["vermelho", "verde", "azul"];

cores[0]              // "vermelho"  ← a contagem começa em 0
cores[2]              // "azul"
cores.length          // 3
cores[cores.length - 1]   // "azul" (o último)

cores.push("preto");      // acrescenta no fim
cores.pop();              // remove o último
cores.includes("verde")   // true
cores.indexOf("azul")     // 2  (posição; -1 se não achar)
cores.join(" / ")         // "vermelho / verde / azul"
```

`const` impede **trocar a lista inteira** por outra, mas permite mudar o **conteúdo** dela
(`push`, `pop`).

MDN: [Array](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Array)

---

## 23. Objetos

Agrupam informações relacionadas, cada uma com um nome (chave).

```js
const livro = {
    titulo: "Dom Casmurro",
    autor: "Machado de Assis",
    ano: 1899
};

livro.titulo          // "Dom Casmurro"
livro["autor"]        // "Machado de Assis"
livro.ano = 1900;     // altera
livro.lido = true;    // acrescenta uma chave nova
```

Listas de objetos são muito comuns:

```js
const planetas = [
    { nome: "Mercúrio", luas: 0 },
    { nome: "Terra",    luas: 1 },
    { nome: "Marte",    luas: 2 }
];

for (const p of planetas) {
    console.log(`${p.nome} tem ${p.luas} lua(s)`);
}
```

MDN: [Trabalhando com objetos](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide/Working_with_objects)

---

## 24. Math: funções matemáticas prontas

```js
Math.round(4.5)     // 5    arredonda para o mais próximo
Math.floor(4.9)     // 4    arredonda para baixo
Math.ceil(4.1)      // 5    arredonda para cima
Math.trunc(-4.7)    // -4   corta a parte decimal
Math.abs(-8)        // 8    valor absoluto (tira o sinal)
Math.max(3, 9, 2)   // 9
Math.min(3, 9, 2)   // 2
Math.sqrt(16)       // 4    raiz quadrada
Math.random()       // número aleatório entre 0 (incluído) e 1 (excluído)

// Inteiro aleatório de 1 a 10:
Math.floor(Math.random() * 10) + 1
```

MDN: [Math](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Global_Objects/Math)

---

## 25. console.log e amigos

```js
console.log("Olá");                 // mostra uma mensagem
console.log("Total:", 42);          // vários valores separados por vírgula ganham espaço automático
console.log(typeof 42);             // diagnóstico de tipo
console.error("Algo deu errado");   // mensagem de erro
console.table(["a", "b", "c"]);     // mostra listas e objetos em forma de tabela
```

**Técnica de depuração:** quando não entender o que o programa está fazendo, espalhe
`console.log` nos pontos suspeitos para ver o valor das variáveis em cada momento.
Depois de achar o problema, remova as linhas.

MDN: [console](https://developer.mozilla.org/pt-BR/docs/Web/API/console)

---

## 26. Entrada do usuário no Node: prompt-sync

O `prompt()` existe só no **navegador**. No **Node**, use o pacote `prompt-sync`.

**Instalar** (uma vez por pasta, no terminal):
```
npm install prompt-sync
```
Se o PowerShell bloquear ("execução de scripts desabilitada"), use `npm.cmd install prompt-sync`.

**Usar** (no topo do arquivo):
```js
const prompt = require("prompt-sync")();

const cidade = prompt("Em que cidade você mora? ");
console.log("Você mora em " + cidade);
```

O que saber:
- `prompt(...)` mostra a pergunta, **espera** o usuário digitar e apertar Enter e **devolve** o que foi digitado;
- o valor devolvido é **sempre texto** (`string`), mesmo que o usuário digite um número;
- se o usuário apertar Enter sem digitar nada, o resultado é `""` (texto vazio);
- se o usuário apertar `Ctrl + C` durante a pergunta, o resultado é `null`;
- deixe um espaço no fim da pergunta para a resposta não ficar colada.

Página do pacote: [npmjs.com/package/prompt-sync](https://www.npmjs.com/package/prompt-sync)

---

## 27. Escopo: onde uma variável existe

Uma variável criada com `let` ou `const` **só existe dentro do bloco `{ }` onde nasceu**.

```js
let temperatura = 30;

if (temperatura > 25) {
    let mensagem = "Está quente";
    console.log(mensagem);     // ok
}

console.log(mensagem);         // ERRO: ReferenceError: mensagem is not defined
```

Se você precisa usar o valor **depois** do bloco, declare a variável **antes** dele e
apenas atribua o valor dentro:

```js
let mensagem;
if (temperatura > 25) {
    mensagem = "Está quente";
}
console.log(mensagem);         // ok
```

MDN: [Bloco](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Statements/block)

---

## 28. Lendo mensagens de erro

A mensagem de erro é uma **pista**, não um castigo. Leia de cima para baixo:

```
C:\...\arquivo.js:12          ← arquivo e LINHA do problema
if x > 3 {
   ^                          ← o ponto exato onde o Node se perdeu
SyntaxError: Unexpected identifier 'x'   ← tipo do erro: descrição
```

| Erro | Significa | Causas comuns |
|---|---|---|
| `SyntaxError` | o código está escrito fora das regras | falta `( )`, `{ }`, aspas; palavra digitada errada |
| `ReferenceError: x is not defined` | esse nome não existe | erro de digitação, maiúscula/minúscula, variável fora do escopo, `prompt` no Node sem o pacote |
| `TypeError: Assignment to constant variable` | tentou trocar o valor de uma `const` | era para ser `let` |
| `TypeError: x is not a function` | chamou com `( )` algo que não é função | nome errado, esqueceu o `require` |
| `Cannot find module 'prompt-sync'` | o pacote não está instalado nesta pasta | rodar `npm install prompt-sync` na pasta certa |

Às vezes o erro de verdade está **na linha anterior** à indicada (por exemplo, uma chave não fechada).

MDN: [Referência de erros](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Reference/Errors)

---

## 29. Armadilhas clássicas

| Armadilha | Errado | Certo |
|---|---|---|
| Ponto como separador de milhar | `1.000` (é 1) | `1000` |
| Vírgula decimal | `3,5` | `3.5` |
| Atribuir em vez de comparar | `if (x = 5)` | `if (x === 5)` |
| Comparação frouxa | `x == "5"` | `x === 5` (com o tipo certo) |
| Faixa matemática | `10 <= x <= 20` | `x >= 10 && x <= 20` |
| Esquecer a conversão | texto digitado usado direto em contas | converter para número antes (seção 7) |
| `+` com texto | `"5" + 2` → `"52"` | `Number("5") + 2` → `7` |
| Espaços na concatenação | `"Olá" + nome` → `"OláAna"` | `"Olá " + nome` ou `` `Olá ${nome}` `` |
| Ponto e vírgula depois do if | `if (x > 3); { ... }` | `if (x > 3) { ... }` |
| Laço que nunca termina | nada muda a condição | algo dentro do laço precisa mudar a condição |
| Esquecer de salvar | roda a versão antiga | `Ctrl + S` antes de `node` |
| Testar só o "meio" | testou 1500 | teste as fronteiras: o número exato, um a menos e um a mais |

---

*Fonte: MDN Web Docs (developer.mozilla.org), conteúdo licenciado sob CC-BY-SA 2.5.
Textos e exemplos adaptados e resumidos para estudo.*
