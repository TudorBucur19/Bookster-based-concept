const editMyBookModal = function () {
  let modal_content = document.createElement("div");
  modal_content.classList.add("edit-book-modal");

  let bookEditForm = document.createElement("form");
  bookEditForm.classList.add("edit-book-form");

  let bookTitleInput = document.createElement("input");
  bookTitleInput.classList.add("edit-book-title");
  bookTitleInput.placeholder = "Book title";

  let bookISBNInput = document.createElement("input");
  bookISBNInput.classList.add("edit-book-isbn");
  bookISBNInput.placeholder = "ISBN";

  let bookPagesInput = document.createElement("input");
  bookPagesInput.classList.add("edit-book-pages");
  bookPagesInput.placeholder = "Nr of pages";

  let bookThumbnailURL = document.createElement("input");
  bookThumbnailURL.classList.add("edit-book-thumbnail-url");
  bookThumbnailURL.placeholder = "Cover photo URL";

  let bookAuthor = document.createElement("input");
  bookAuthor.classList.add("edit-book-author");
  bookAuthor.placeholder = "Author";

  let bookDescription = document.createElement("input");
  bookDescription.classList.add("edit-book-description");
  bookDescription.placeholder = "Description";

  let bookCategory = document.createElement("input");
  bookCategory.classList.add("edit-book-category");
  bookCategory.placeholder = "Category";

  let bookEditSubmit = document.createElement("button");
  bookEditSubmit.type = "submit";
  bookEditSubmit.innerText = "Submit";
  bookEditSubmit.classList.add("edit-book-submit");

  modal_content.appendChild(bookEditForm);
  bookEditForm.appendChild(bookTitleInput);
  bookEditForm.appendChild(bookISBNInput);
  bookEditForm.appendChild(bookPagesInput);
  bookEditForm.appendChild(bookThumbnailURL);
  bookEditForm.appendChild(bookAuthor);
  bookEditForm.appendChild(bookDescription);
  bookEditForm.appendChild(bookCategory);
  bookEditForm.appendChild(bookEditSubmit);

  return modal_content;
};
