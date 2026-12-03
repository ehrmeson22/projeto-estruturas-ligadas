'use strict';

class Node {
  constructor(element, next = null) {
    this.element = element;
    this.next = next;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this._size = 0;
  }

  append(element) {
    const node = new Node(element);

    if (this.isEmpty()) {
      this.head = node;
    } else {
      let current = this.head;

      while (current.next !== null) {
        current = current.next;
      }

      current.next = node;
    }

    this._size++;
  }

  indexOfTitle(title) {
    const searchedTitle = title.trim().toLowerCase();
    let current = this.head;
    let position = 0;

    while (current !== null) {
      if (current.element.title.toLowerCase() === searchedTitle) {
        return position;
      }

      current = current.next;
      position++;
    }

    return -1;
  }

  removeById(id) {
    let current = this.head;
    let previous = null;

    while (current !== null) {
      if (current.element.id === id) {
        if (previous === null) {
          this.head = current.next;
        } else {
          previous.next = current.next;
        }

        this._size--;
        return current.element;
      }

      previous = current;
      current = current.next;
    }

    return null;
  }

  size() {
    return this._size;
  }

  isEmpty() {
    return this._size === 0;
  }

  forEach(callback) {
    let current = this.head;
    let position = 0;

    while (current !== null) {
      callback(current.element, position);
      current = current.next;
      position++;
    }
  }
}

const catalog = new LinkedList();
let nextBookId = 1;

const bookForm = document.querySelector('#book-form');
const titleInput = document.querySelector('#book-title');
const authorInput = document.querySelector('#book-author');
const searchInput = document.querySelector('#search');
const bookGrid = document.querySelector('#book-grid');
const emptyState = document.querySelector('#empty-state');
const emptyTitle = document.querySelector('#empty-title');
const emptyCopy = document.querySelector('#empty-copy');
const bookCount = document.querySelector('#book-count');
const countLabel = document.querySelector('#count-label');
const feedback = document.querySelector('#feedback');

function createBookCard(book, position) {
  const card = document.createElement('article');
  card.className = 'book-card';
  card.dataset.bookId = book.id;

  const cover = document.createElement('div');
  const coverColor = ((book.id - 1) % 5) + 1;
  cover.className = `cover cover-${coverColor}`;

  const coverNumber = document.createElement('span');
  coverNumber.className = 'cover-number';
  coverNumber.textContent = `Nº ${String(position + 1).padStart(2, '0')}`;

  const coverTitle = document.createElement('span');
  coverTitle.className = 'cover-letter';
  coverTitle.textContent = book.title;

  cover.append(coverNumber, coverTitle);

  const info = document.createElement('div');
  info.className = 'book-info';

  const title = document.createElement('h3');
  title.className = 'book-title';
  title.textContent = book.title;

  const author = document.createElement('p');
  author.className = 'book-author';
  author.textContent = `por ${book.author}`;

  const cardFooter = document.createElement('div');
  cardFooter.className = 'card-footer';

  const positionLabel = document.createElement('span');
  positionLabel.className = 'card-position';
  positionLabel.textContent = `NA ESTANTE · ${String(position + 1).padStart(2, '0')}`;

  const removeButton = document.createElement('button');
  removeButton.className = 'remove-button';
  removeButton.type = 'button';
  removeButton.textContent = 'Remover';
  removeButton.setAttribute('aria-label', `Remover ${book.title}`);
  removeButton.addEventListener('click', () => {
    catalog.removeById(book.id);
    feedback.textContent = `“${book.title}” foi removido da estante.`;
    renderCatalog();
  });

  cardFooter.append(positionLabel, removeButton);
  info.append(title, author, cardFooter);
  card.append(cover, info);

  return card;
}

function updateCount() {
  const total = catalog.size();
  bookCount.textContent = total;
  countLabel.textContent = total === 1 ? 'livro na estante' : 'livros na estante';
}

function filterBooks() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  catalog.forEach((book) => {
    const card = bookGrid.querySelector(`[data-book-id="${book.id}"]`);
    const matches = book.title.toLowerCase().includes(query)
      || book.author.toLowerCase().includes(query);

    card.hidden = !matches;

    if (matches) {
      visibleCount++;
    }
  });

  if (catalog.isEmpty()) {
    emptyTitle.textContent = 'Sua estante começa aqui';
    emptyCopy.textContent = 'Adicione um livro pelo formulário para vê-lo aparecer nesta página.';
    emptyState.hidden = false;
  } else if (visibleCount === 0) {
    emptyTitle.textContent = 'Nenhum livro encontrado';
    emptyCopy.textContent = 'Tente buscar por outro título ou autor.';
    emptyState.hidden = false;
  } else {
    emptyState.hidden = true;
  }

  if (query !== '' && !catalog.isEmpty()) {
    feedback.textContent = `${visibleCount} ${visibleCount === 1 ? 'livro encontrado' : 'livros encontrados'}.`;
  } else if (query === '') {
    feedback.textContent = '';
  }
}

function renderCatalog() {
  bookGrid.replaceChildren();

  catalog.forEach((book, position) => {
    bookGrid.append(createBookCard(book, position));
  });

  updateCount();
  filterBooks();
}

bookForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const author = authorInput.value.trim();

  if (title === '' || author === '') {
    feedback.textContent = 'Preencha o título e o nome do autor.';
    return;
  }

  catalog.append({ id: nextBookId, title, author });
  nextBookId++;

  feedback.textContent = `“${title}” foi adicionado à estante.`;
  bookForm.reset();
  renderCatalog();
  titleInput.focus();
});

searchInput.addEventListener('input', filterBooks);

renderCatalog();
