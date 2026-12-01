# Documento de Testes – Catálogo de Livros Harry Potter

## 1. Objetivo

Este documento apresenta os testes funcionais da aplicação Catálogo de Livros Harry Potter, desenvolvida em React. O objetivo é verificar o funcionamento das funcionalidades implementadas, garantindo que a aplicação responda corretamente às ações do usuário e apresente as informações esperadas.

## 2. Responsáveis pelos testes

| Integrante | Responsabilidade |
|---|---|
| Tamires Costa | Testadora |

## 3. Casos de teste

### T01 – Carregamento inicial
**Descrição:** Verificar se a aplicação é carregada corretamente ao ser aberta, apresentando os elementos iniciais da interface.

**Procedimento:** Acessar a aplicação pelo navegador.

**Resultado esperado:** Exibir o título da aplicação e o botão "Buscar Livros", sem apresentar erros.

**Status:** Aprovado.

### T02 – Busca de livros
**Descrição:** Verificar se o botão de busca realiza corretamente a requisição à API externa e obtém os dados dos livros.

**Procedimento:** Clicar no botão "Buscar Livros".

**Resultado esperado:** A aplicação deve realizar a requisição e receber a lista de livros disponibilizada pela API.

**Status:** Aprovado.

### T03 – Mensagem de carregamento
**Descrição:** Verificar se o sistema informa ao usuário que os dados estão sendo carregados durante a requisição.

**Procedimento:** Clicar no botão de busca e observar a interface enquanto os dados são solicitados.

**Resultado esperado:** Exibir a mensagem "Buscando livros..." durante o carregamento.

**Status:** Aprovado.

### T04 – Exibição da lista de livros
**Descrição:** Verificar se os livros recebidos pela API são apresentados corretamente na interface, com suas respectivas informações principais.

**Procedimento:** Realizar a busca e observar a lista após o carregamento.

**Resultado esperado:** Apresentar os títulos e os anos de lançamento dos livros.

**Status:** Aprovado.

### T05 – Seleção de livro
**Descrição:** Verificar se o usuário consegue selecionar um livro da lista para consultar suas informações detalhadas.

**Procedimento:** Clicar em um dos livros apresentados.

**Resultado esperado:** Abrir o card correspondente ao livro selecionado.

**Status:** Aprovado.

### T06 – Exibição dos detalhes do livro
**Descrição:** Verificar se o card apresenta corretamente as informações referentes ao livro escolhido.

**Procedimento:** Selecionar um livro e observar os dados exibidos no card.

**Resultado esperado:** Apresentar a capa, o título, o ano de lançamento, a descrição e a quantidade de páginas, quando disponível.

**Status:** Aprovado.

### T07 – Fechamento do card
**Descrição:** Verificar se o usuário consegue fechar o card de detalhes sem perder a lista de livros carregada.

**Procedimento:** Clicar no botão "Fechar" presente no card.

**Resultado esperado:** Ocultar o card e manter a lista de livros disponível na tela.

**Status:** Aprovado.

### T08 – Tratamento de erros
**Descrição:** Verificar se a aplicação consegue identificar e informar ao usuário quando ocorre uma falha durante a busca dos livros.

**Procedimento:** Simular uma falha na conexão com a API e realizar uma nova busca.

**Resultado esperado:** Exibir uma mensagem informando que não foi possível buscar os livros.

**Status:** Aprovado.

### T09 – Nova tentativa de busca
**Descrição:** Verificar se o botão de tentar novamente permite realizar outra requisição após uma falha anterior.

**Procedimento:** Após a exibição da mensagem de erro, clicar em "Tentar novamente".

**Resultado esperado:** A aplicação deve realizar uma nova tentativa de busca dos livros.

**Status:** Aprovado.

### T10 – Responsividade
**Descrição:** Verificar se a interface se adapta a diferentes tamanhos de tela, mantendo a organização e a visualização dos elementos.

**Procedimento:** Acessar a aplicação em uma tela com largura reduzida.

**Resultado esperado:** A lista e o card devem ser organizados verticalmente, permitindo a utilização da aplicação em dispositivos com telas menores.

**Status:** Aprovado.

## 4. Resumo dos resultados

| Identificação | Teste | Resultado |
|---|---|---|
| T01 | Carregamento inicial | Aprovado |
| T02 | Busca de livros | Aprovado |
| T03 | Mensagem de carregamento | Aprovado |
| T04 | Exibição da lista | Aprovado |
| T05 | Seleção de livro | Aprovado |
| T06 | Detalhes do livro | Aprovado |
| T07 | Fechamento do card | Aprovado |
| T08 | Tratamento de erros | Aprovado |
| T09 | Nova tentativa | Aprovado |
| T10 | Responsividade | Aprovado |

**Total:** 10 testes registrados como aprovados.

## 5. Considerações finais

Os testes contemplam as principais funcionalidades da aplicação, desde o carregamento inicial e a busca dos livros até a apresentação dos detalhes e o tratamento de possíveis falhas.

A realização dos testes permite avaliar o comportamento da aplicação, identificar possíveis problemas e verificar se as funcionalidades desenvolvidas atendem aos requisitos estabelecidos para a atividade.
