let params = new URLSearchParams(window.location.search);
const currentBookId = params.get("bookid");

const renderBookDetails = function (data) {
  bookCover.setAttribute(
    "src",
    `${data.thumbnailUrl ? data.thumbnailUrl : "./assets/missingCover.jpg"}`
  );
  bookTitle.innerHTML = `${data.title}`;
  bookAuthor.innerHTML = `by: ${data.authors[0]}`;
  bookCategory.innerHTML = `Category: <span class="categ-span">${data.categories[0]}</span>`;
  bookPages.innerHTML = `Number of pages: <span class="pages-span">${data.pageCount}</span>`;
  bookDescription.innerHTML = `${data.longDescription.slice(0, 660)}`;
  if (data.borrowed === "true") {
    getNowBtn.removeEventListener("click", borrowModalEventListener);
    getNowBtn.style.backgroundColor = "green";
    getNowBtn.innerText = "Borrowed";
  }
};

let bookCover = document.querySelector(".book-cover");
let bookTitle = document.querySelector(".book-title");
let bookAuthor = document.querySelector(".book-author");
let bookCategory = document.querySelector(".book-category");
let bookPages = document.querySelector(".book-pages");
let bookDescription = document.querySelector(".book-description");

if (currentBookId) {
  const bookDetails = firebase
    .firestore()
    .collection("BookCollection")
    .doc(currentBookId)
    .get()
    .then((doc) => renderBookDetails(doc.data().element))
    .catch((err) => console.log(err));
}
