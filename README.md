# ♻️ Sistema de Trocas de Itens

## 📌 Sobre o projeto

O **Sistema de Trocas de Itens** é um site desenvolvido para permitir que usuários cadastrem objetos que desejam trocar e encontrem itens publicados por outras pessoas.

A proposta é incentivar a reutilização de objetos, facilitar trocas entre pessoas e evitar o desperdício, permitindo que um usuário ofereça um item em troca de outro sem precisar realizar uma compra.

O sistema foi desenvolvido utilizando HTML, CSS e JavaScript, com armazenamento de informações no próprio navegador por meio do `localStorage`.

## 🚀 Funcionalidades

O site possui as seguintes funcionalidades:

- **Cadastro de usuário:** permite informar nome, e-mail e CEP.
- **Consulta de CEP:** utiliza a API ViaCEP para buscar automaticamente o bairro, a cidade e o estado do usuário.
- **Página inicial:** apresenta os itens cadastrados pelos usuários.
- **Cadastro de itens:** permite adicionar um item, selecionar sua categoria e inserir uma descrição.
- **Meus itens:** mostra os itens cadastrados pelo próprio usuário.
- **Exclusão de itens:** permite excluir itens publicados.
- **Propostas de troca:** possibilita oferecer um objeto em troca de outro.
- **Telefone para contato:** solicita um telefone para facilitar o contato entre os usuários.
- **Lista de trocas:** apresenta as propostas enviadas e recebidas, incluindo o status.
- **Perfil:** exibe as informações cadastradas pelo usuário.
- **Modo escuro:** permite alternar entre o tema claro e o tema escuro.

## 🛠️ Tecnologias utilizadas

- **HTML5:** estrutura das páginas e dos elementos do site.
- **CSS3:** estilização, cores, organização e aparência visual.
- **JavaScript:** responsável pelas funcionalidades, interações e manipulação dos dados.
- **LocalStorage:** armazena os dados no navegador, permitindo que permaneçam salvos mesmo após fechar a página.
- **API ViaCEP:** consulta informações de endereço utilizando o CEP informado.

## 📂 Organização dos arquivos

O projeto deve estar organizado da seguinte maneira:

```text
Sistema-de-Trocas/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

- `index.html`: contém a estrutura do site.
- `style.css`: contém os estilos visuais.
- `script.js`: contém as funções e a lógica do sistema.
- `README.md`: apresenta as informações e instruções do projeto.

## ▶️ Como executar o projeto

### 1. Baixar ou clonar o projeto

Caso esteja utilizando o GitHub, faça o download dos arquivos ou clone o repositório.

Para clonar pelo terminal:

```bash
git clone LINK-DO-REPOSITORIO
```

### 2. Abrir a pasta

Abra a pasta do projeto no Visual Studio Code.

### 3. Executar o site

Existem duas maneiras de executar:

**Opção 1 — Pelo navegador:**

1. Localize o arquivo `index.html`.
2. Clique duas vezes nele.
3. O site será aberto no navegador.

**Opção 2 — Pelo Live Server:**

1. Abra o projeto no Visual Studio Code.
2. Instale a extensão Live Server, caso ainda não tenha.
3. Clique com o botão direito no arquivo `index.html`.
4. Selecione **Open with Live Server**.
5. O site será aberto automaticamente no navegador.

## 📖 Como utilizar o site

### 1. Cadastro

Ao entrar no site, o usuário deverá preencher:

- Nome completo;
- E-mail;
- CEP.

Depois, deverá clicar no botão de cadastro. O sistema consultará o CEP e preencherá as informações de localização.

### 2. Página inicial

Após o cadastro, o usuário será direcionado para a página inicial, onde poderá visualizar os itens disponíveis para troca, incluindo nome, categoria, descrição e localização de quem publicou.

### 3. Adicionar um item

Na seção de itens, o usuário poderá cadastrar um objeto informando:

- Nome do item;
- Categoria;
- Descrição.

Após preencher os campos, basta adicionar o item para que ele apareça na lista de disponíveis.

### 4. Meus itens

Nessa seção, o usuário poderá visualizar os objetos que cadastrou e excluir aqueles que não deseja mais disponibilizar.

### 5. Enviar uma proposta de troca

Para enviar uma proposta:

1. Acesse a página inicial.
2. Escolha um item publicado por outra pessoa.
3. Clique em **Enviar proposta**.
4. Informe o que deseja oferecer em troca.
5. Digite um telefone para contato.
6. Confirme o envio.

A proposta será registrada com o status inicial de "Pendente".

### 6. Visualizar propostas

Na seção de trocas, será possível consultar as propostas enviadas e recebidas, visualizar os itens envolvidos e conferir as informações de contato.

### 7. Perfil

Na seção de perfil, o usuário poderá visualizar seus dados cadastrados, incluindo nome, e-mail, bairro, cidade e estado.

### 8. Modo escuro

O botão de tema permite alternar entre o modo claro e o modo escuro. A preferência fica salva no navegador.

## 💾 Como funciona o armazenamento?

O projeto utiliza o `localStorage`, recurso do navegador que permite armazenar informações localmente.

São armazenados três conjuntos principais de informações:

- `usuario`: guarda os dados do usuário cadastrado.
- `itens`: guarda os objetos adicionados ao site.
- `trocas`: guarda as propostas de troca realizadas.

Também é armazenada a preferência de tema, para manter o modo claro ou escuro escolhido.

**Importante:** os dados ficam salvos apenas no navegador e no dispositivo em que foram cadastrados. O projeto ainda não utiliza um banco de dados ou sistema de contas compartilhado entre diferentes usuários.

## 🌐 API utilizada

O projeto utiliza a API gratuita **ViaCEP** para consultar informações de endereço.

Endereço da API:

https://viacep.com.br/

A consulta é realizada utilizando o CEP informado pelo usuário, permitindo obter automaticamente o bairro, a cidade e a unidade federativa.

## 🎯 Objetivo do projeto

O objetivo é desenvolver uma plataforma simples e acessível que facilite a troca de objetos entre pessoas, incentivando o consumo consciente, a reutilização de produtos e a sustentabilidade.

Além disso, o projeto permite aplicar conhecimentos de desenvolvimento web, principalmente HTML, CSS, JavaScript, manipulação do DOM, funções, eventos, armazenamento local e consumo de APIs.

