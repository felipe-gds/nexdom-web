# 🚀 Nexdom Web - Automação de Testes (E2E)

![Cypress](https://img.shields.io/badge/Cypress-15+-17202C?style=for-the-badge&logo=cypress&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-20+-43853D?style=for-the-badge&logo=node.js&logoColor=white)

Projeto de automação de testes End-to-End (E2E) para o portal web da NEXDOM, desenvolvido com foco em **Clean Code** e manutenibilidade utilizando o padrão de projeto **Page Object Model (POM)**.

---
## Pré-requisitos
- Node.js 20+
- npm

## Baixar o projeto
- Baixe/clone o repositório.
https://github.com/felipe-gds/nexdom.git

## Configuração
- O Cypress utiliza em `cypress.config.js` tamanho de viewport 1280x720.
- Não há `.env` necessário neste repositório.
- Os testes acessam o site diretamente via URL fixa (`https://nexdom.tec.br/`). Se precisar trocar de ambiente, atualize os métodos de navegação em `cypress/support/pages` (ex.: `homePage/homePage.js`, `contato/contato.js`).

---

## Instalar dependências
No diretório do projeto:

```powershell
npm install
```

## Executar testes

### Abrir (modo interativo)
```powershell
npx cypress open
```

Selecione um arquivo em `cypress/e2e/`:
- `home.cy.js`
- `solucoes.cy.js`
- `contato.cy.js`

### Rodar (headless)
```powershell
npx cypress run
```

### Rodar um spec específico
```powershell
npx cypress run --spec "cypress/e2e/home.cy.js"
```

## 🏗️ Arquitetura do Projeto


```text
📦 nexdom-web
 ┣ 📂 cypress
 ┃ ┣ 📂 e2e                 # Especificações (Specs) - A jornada do usuário
 ┃ ┃ ┣ 📜 home.cy.js
 ┃ ┃ ┣ 📜 solucoes.cy.js
 ┃ ┃ ┗ 📜 contato.cy.js
 ┃ ┣ 📂 support
 ┃ ┃ ┣ 📂 pages             # Page Objects - Ações e Validações da UI
 ┃ ┃ ┃ ┣ 📂 home
 ┃ ┃ ┃ ┃ ┣ 📜 homePage.js   # Métodos de interação da página
 ┃ ┃ ┃ ┃ ┗ 📜 elements.js   # Dicionário de seletores isolados
 ┃ ┃ ┃ ┣ 📂 contato
 ┃ ┃ ┃ ┃ ┣ 📜 contato.js
 ┃ ┃ ┃ ┃ ┗ 📜 elements.js
 ┃ ┃ ┣ 📜 commands.js       # Comandos customizados do Cypress
 ┃ ┃ ┗ 📜 e2e.js            # Setup global e imports compartilhados
 ┣ 📜 cypress.config.js     # Configurações globais (Viewport 1280x720, etc)
 ┗ 📜 package.json          # Dependências do projeto