const addBookBtn = document.querySelector(".add-book-btn");

const createAddBookModal = function () {
  let modal_content = document.createElement("div");
  modal_content.classList.add("add-book-modal");

  let bookAddForm = document.createElement("form");
  bookAddForm.classList.add("add-book-form");

  let bookTitleInput = document.createElement("input");
  bookTitleInput.classList.add("add-book-title");
  bookTitleInput.placeholder = "Book title";

  let bookISBNInput = document.createElement("input");
  bookISBNInput.classList.add("add-book-isbn");
  bookISBNInput.placeholder = "ISBN";

  let bookPagesInput = document.createElement("input");
  bookPagesInput.classList.add("add-book-pages");
  bookPagesInput.placeholder = "Nr of pages";

  let bookThumbnailURL = document.createElement("input");
  bookThumbnailURL.classList.add("add-book-thumbnail-url");
  bookThumbnailURL.placeholder = "Cover photo URL";
  bookThumbnailURL.required = true;

  let bookAuthor = document.createElement("input");
  bookAuthor.classList.add("add-book-author");
  bookAuthor.placeholder = "Author";

  let bookDescription = document.createElement("input");
  bookDescription.classList.add("add-book-description");
  bookDescription.placeholder = "Description";

  let bookCategory = document.createElement("input");
  bookCategory.classList.add("add-book-category");
  bookCategory.placeholder = "Category";

  let bookAddSubmit = document.createElement("button");
  bookAddSubmit.type = "submit";
  bookAddSubmit.innerText = "Submit";
  bookAddSubmit.classList.add("add-book-submit");

  let bookAddMessage = document.createElement("p");
  bookAddMessage.classList.add("add-book-message");
  bookAddMessage.style.display = "none";

  modal_content.appendChild(bookAddForm);
  bookAddForm.appendChild(bookTitleInput);
  bookAddForm.appendChild(bookISBNInput);
  bookAddForm.appendChild(bookPagesInput);
  bookAddForm.appendChild(bookThumbnailURL);
  bookAddForm.appendChild(bookAuthor);
  bookAddForm.appendChild(bookDescription);
  bookAddForm.appendChild(bookCategory);
  bookAddForm.appendChild(bookAddSubmit);
  bookAddForm.appendChild(bookAddMessage);

  return modal_content;
};
console.log(addBookBtn);
addBookBtn.addEventListener("click", () => {
  createModal(createAddBookModal(), "Add a book");
});
