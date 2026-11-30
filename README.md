# Meu Editor LaTeX (substituto do Prism)

Editor LaTeX local: você escreve à esquerda e vê o PDF compilado à direita.

## Requisitos (instalar uma vez)
1. **Node.js** 18+ — https://nodejs.org
2. **MiKTeX** (Windows) — https://miktex.org/download
   Na instalação, marque "Install missing packages on-the-fly: **Yes**".

## Como usar
```
node server.js
```
Depois abra http://localhost:3000 no navegador.

- Compila sozinho 1,5 s depois que você para de digitar (dá para desligar em "Auto")
- `Ctrl+S` compila na hora
- Escolha `xelatex` se o documento usar `fontspec` ou fontes do sistema
- O texto fica salvo em `documento.tex`, na mesma pasta

Não precisa de `npm install`: o servidor usa só módulos nativos do Node.
