Catálogo de livros
Projeto em JavaScript para praticar uma lista simplesmente encadeada. A versão web mostra os livros em cards e oferece formulário de cadastro, busca por título ou autor e remoção de livros.

Cada nó (Node) guarda um livro no campo element e a referência para o próximo nó no campo next. A classe LinkedList mantém o início da lista em head e acompanha a quantidade de elementos em _size. Os livros do catálogo são armazenados nos nós, sem usar um array como estrutura de armazenamento.
Arquivos
- index.html: estrutura da página e formulário.
- style.css: cores, tipografia, cards e adaptação para telas menores.
- app.js: lista encadeada e interações da página.
Como abrir a versão web
Abra o arquivo index.html em um navegador. Não é necessário instalar dependências.
Como executar a versão de terminal
É necessário ter Node.js 18 ou mais recente. No terminal, dentro desta pasta, execute:
node index.js
Operações da lista no terminal
- Cadastrar no final (append) ou inserir em uma posição (insert)
- Listar (toString), buscar (indexOf) e remover (remove / removeAt)
- Consultar quantidade (size), verificar se está vazia (isEmpty) e limpar (clear)
