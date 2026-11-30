# Meu Editor LaTeX

Editor LaTeX que roda no seu computador. Você escreve o código à esquerda e vê o PDF compilado à direita, no navegador, sem conta, sem internet e sem limite de compilações.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js&logoColor=white)
![LaTeX](https://img.shields.io/badge/LaTeX-MiKTeX-008080?logo=latex&logoColor=white)
![Dependências](https://img.shields.io/badge/depend%C3%AAncias-zero-brightgreen)

---

## Funcionalidades

- **Editor com realce de sintaxe** (CodeMirror, tema escuro, números de linha)
- **Pré-visualização do PDF** ao lado do código
- **Compilação automática** 1,5 s depois que você para de digitar (opção *Auto*)
- **`Ctrl+S`** para compilar na hora
- **Três motores**: `pdflatex`, `xelatex` e `lualatex`
- **Erros resumidos**: mostra só as linhas importantes do log (`!` e `l.<número>`)
- **Salvamento automático**: o último texto compilado fica em `documento.tex` e é carregado de novo ao abrir a página
- **Baixar `.tex`** e **Baixar PDF** com um clique
- **Zero dependências**: o servidor usa só módulos nativos do Node, sem `npm install`

---

## Requisitos

| Programa | Versão | Para quê |
|---|---|---|
| [Node.js](https://nodejs.org) | 18 ou mais nova | Roda o servidor local |
| [MiKTeX](https://miktex.org/download) (Windows) | qualquer recente | Compila o LaTeX (`pdflatex`, `xelatex`, `lualatex`) |

---

## Instalação

### 1. Instale o MiKTeX

Pelo PowerShell:

```powershell
winget install MiKTeX.MiKTeX
```

Depois de instalar:

1. Abra o **MiKTeX Console** (menu Iniciar).
2. Em **Updates**, clique em *Check for updates* e depois em *Update now*.
3. Em **Settings**, marque **"Always install missing packages on-the-fly"**. Assim os pacotes que faltarem são baixados sozinhos na hora de compilar.

**Feche e abra o terminal de novo** e confira:

```powershell
pdflatex --version
```

Se aparecer a versão, está tudo certo.

### 2. Baixe o projeto

```powershell
git clone https://github.com/younglherme/editorLatex.git
cd editorLatex
```

---

## Como usar

Na pasta do projeto:

```powershell
node server.js
```

Abra **http://localhost:3000** no navegador.

### Barra de ferramentas

| Controle | O que faz |
|---|---|
| **Status** (✅ OK / ❌ Erro / ⏳) | Resultado da última compilação |
| **Auto** | Liga/desliga a compilação automática enquanto você digita |
| **pdflatex / xelatex / lualatex** | Escolhe o motor de compilação |
| **Compilar (Ctrl+S)** | Compila na hora |
| **Baixar .tex** | Baixa o código-fonte como `documento.tex` |
| **Baixar PDF** | Baixa o último PDF gerado como `documento.pdf` |

Quando dá erro, o painel vermelho abaixo do editor mostra a mensagem e a linha do problema.

Para parar o servidor, use `Ctrl+C` no terminal.

### Qual motor escolher?

- **pdflatex**: o padrão e o mais rápido. Serve para quase tudo.
- **xelatex**: use quando o documento tiver `\usepackage{fontspec}` ou fontes instaladas no Windows (Arial, Calibri etc.).
- **lualatex**: alternativa ao xelatex, com suporte a scripts Lua.

---
