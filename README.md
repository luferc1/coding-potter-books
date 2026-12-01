# Catálogo de Livros - Harry Potter

## Descrição

Aplicação web desenvolvida em React com o objetivo de apresentar um catálogo dos livros da saga Harry Potter. Os dados são obtidos por meio de uma API externa, permitindo que o usuário visualize os livros disponíveis e consulte informações específicas de cada obra.

O projeto foi desenvolvido como atividade prática, aplicando conceitos de componentes, gerenciamento de estados, consumo de API e organização de código em React.

## Funcionalidades

- **Buscar livros:** realiza uma requisição à API para obter a lista de livros.
- **Listagem:** apresenta os títulos e os anos de lançamento das obras.
- **Detalhes do livro:** permite selecionar um livro para visualizar sua capa, título, ano de lançamento, descrição e quantidade de páginas, quando disponível.
- **Fechar detalhes:** permite fechar o card de informações e retornar à visualização da lista.
- **Carregamento:** apresenta uma mensagem enquanto os dados estão sendo buscados.
- **Tratamento de erros:** informa quando ocorre uma falha na requisição e disponibiliza a opção de tentar novamente.

## Tecnologias utilizadas

- React
- JavaScript
- HTML5
- CSS3
- Fetch API
- Potter API

## API utilizada

Os dados dos livros são obtidos por meio da Potter API:

https://potterapi-fedeperin.vercel.app/pt/books

## Organização do projeto

```text
src/
├── components/
│   ├── BookList.js
│   └── BookCard.js
├── App.js
├── App.css
└── index.js
```

- **App.js:** componente principal, responsável pelo gerenciamento dos estados e pela busca dos livros na API.
- **BookList.js:** responsável por apresentar a lista de livros e permitir a seleção de uma obra.
- **BookCard.js:** responsável por exibir as informações detalhadas do livro selecionado.
- **App.css:** contém os estilos da aplicação.

## Como executar o projeto

1. Clone este repositório:

```bash
git clone https://github.com/luferc1/coding-potter-books.git
```

2. Entre na pasta do projeto:

```bash
cd coding-potter-books
```

3. Instale as dependências:

```bash
npm install
```

4. Execute a aplicação:

```bash
npm start
```

5. Acesse no navegador o endereço disponibilizado pelo React.

## Equipe e responsabilidades

| Integrante | Responsabilidade |
|---|---|
| Lucas Macedo | Scrum Master e Desenvolvedor |
| Tamires Costa | Testadora |

## Testes

Foram considerados testes funcionais para verificar o comportamento da aplicação, incluindo:

- Busca e carregamento dos livros.
- Exibição correta da lista.
- Seleção de um livro.
- Exibição das informações detalhadas.
- Fechamento do card.
- Tratamento de falhas na requisição.
- Funcionamento da opção de tentar novamente.

## Considerações finais

O desenvolvimento desta aplicação permitiu colocar em prática conceitos fundamentais do React, principalmente a criação e reutilização de componentes, o gerenciamento de estados com `useState` e o consumo de dados de uma API externa. Também foram trabalhados aspectos de organização, colaboração e divisão de responsabilidades durante o desenvolvimento do projeto.
