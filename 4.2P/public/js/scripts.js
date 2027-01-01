let bookList = [];

function renderBooks(items) {
  const collection = $('#book-collection');
  collection.empty();
  $('#book-count').text(`${items.length} books`);
  $('#status').text(items.length ? '' : 'No matching books found.');
  items.forEach(book => {
    const item = $('<li>').addClass('collection-item avatar');
    $('<img>').addClass('circle').attr({ src: book.image, alt: book.title + ' illustration' }).appendTo(item);
    $('<span>').addClass('title').text(book.title).appendTo(item);
    $('<p>').text(`${book.author}`).appendTo(item);
    $('<p>').text(book.genre).appendTo(item);
    const link = $('<a>').addClass('secondary-content book-details').attr({ href: '#bookModal', 'data-id': book.id, 'aria-label': 'Details for ' + book.title });
    $('<i>').addClass('material-icons').text('info_outline').appendTo(link);
    item.append(link);
    collection.append(item);
  });
}

let activeRequest;

function getBooks() {
    const query = $('#search').val().trim();

    if (activeRequest) {
        activeRequest.abort();
    }

    activeRequest = $.get('/api/books', {
        search: query
    })
    .done(response => {
        bookList = response.data;
        renderBooks(bookList);
    })
    .fail((xhr, status) => {
        if (status !== 'abort') {
            $('#status').text('Unable to load books.');
        }
    });
}

function filterBooks() {
    getBooks();
}

$(document).ready(function () {
  $('.modal').modal();
  $('#search').on('input', filterBooks);
  $('#book-collection').on('click', '.book-details', function (event) {
    event.preventDefault();
    const book = bookList.find(book => book.id === Number($(this).attr('data-id')));
    if (!book) return;
    $('#modal-title').text(book.title);
    $('#modal-author').text(`${book.author}`);
    $('#modal-genre').text(book.genre);
    $('#modal-description').text(book.description);
    $('#bookModal').modal('open');
  });
  getBooks();
});
