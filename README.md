## Projeto de Automação de Testes – Sauce Demo com Playwright - Page Objects

Este projeto foi desenvolvido como parte da mentoria de QA da Heart e também como forma de praticar, demonstrar meus conhecimentos em automação de testes e gerar material para meu portfólio, com foco em boas práticas de automação de testes utilizando Playwright. O objetivo é validar diferentes cenários de login no site [Sauce Demo](https://www.saucedemo.com/), aplicando Page Objects, massa de dados externa e relatórios com Allure.

---

#### Objetivo:

Automatizar os fluxos básicos de usuário da aplicação **Sauce Demo**, como:

- Login;

- Mais funcionalidades serão implementadas no projeto futuramente.

---

#### Tecnologias utilizadas:

- **Playwright** – Framework para automação de testes end-to-end;

- **JavaScript** - Linguagem de programação para desenvolver os scripts de teste;

- **Allure** - Geração de relatórios detalhados e interativos.

---

#### Estrutura do Projeto:

O projeto segue o padrão Page Object Model (POM), garantindo separação de responsabilidades e fácil manutenção do código:

- **pages/** → contém os objetos de página


    - Cada tela possui:

       - Arquivo de seletores (selectors);

       - Arquivo de ações (page);


- **tests/** → contém os cenários de teste

- **data/** → contém a massa de dados (usuarios.json)

---

#### Benefícios do POM:

- Código mais organizado;

- Reutilização de componentes;

- Facilidade de manutenção.

----

### Como executar os testes:

#### 1. Clonar o repositório:

```
git clone https://github.com/barbaramsilveira/automacaoIntermediariaPlaywrightSauceDemoJs.git
```
----
#### 2. Instalar dependências:

```
npm install
```
----
#### 3. Inicialize o Playwright:

```
npm init playwright@latest

```

- Durante a configuração, confirme:

    - **Linguagem:** JavaScript

    - **Pasta de testes:** tests

    - **Adicionar workflow GitHub Actions:** opcional

    - **Instalar navegadores Playwright:** sim

----
#### 4. Executar os testes:

- Rodar todos os testes:

```
npx playwright test
```
- Rodar em modo headed (com navegador visível):

```
npx playwright test --headed
```
- Rodar apenas um arquivo de teste:

```
npx playwright test tests/login.spec.js
```

----
#### 5. Relatórios:

- Abrir o relatório HTML padrão do Playwright:

```
npx playwright show-report
```
- Gerar e abrir relatório Allure:

```
npx allure generate allure-results --clean
npx allure open
```

----
#### Cenários Implementados

**Login com sucesso** → usuário standard_user;

**Login bloqueado** → usuário locked_out_user;

**Login com problemas** → usuário problem_user (com bugs);

----
#### Boas práticas aplicadas

- Uso de Page Objects para separar lógica de interação da lógica de teste;

- Massa de dados externa (usuarios.json) para facilitar manutenção e reuso;

- Hooks (beforeEach) para setup consistente antes de cada teste;

- Validações com expect para garantir resultados esperados;

- Relatórios Allure para análise visual dos testes;

- Execução em múltiplos navegadores (Chromium, WebKit e Firefox) para ampliar cobertura.