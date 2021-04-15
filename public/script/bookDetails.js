let params = new URLSearchParams(window.location.search);
const currentBookId = params.get("bookid");

let bookCover = document.querySelector(".book-cover");
let bookTitle = document.querySelector(".book-title");
let bookAuthor = document.querySelector(".book-author");
let bookCategory = document.querySelector(".book-category");
let bookPages = document.querySelector(".book-pages");
let bookDescription = document.querySelector(".book-description");

const renderBookDetails = function (data) {
  bookCover.setAttribute("src", `${data.thumbnailUrl}`);
  bookTitle.innerHTML = `${data.title}`;
  bookAuthor.innerHTML = `by: ${data.authors[0]}`;
  bookCategory.innerHTML = `Category: ${data.categories[0]}`;
  bookPages.innerHTML = `Number of pages: ${data.pageCount}`;
  bookDescription.innerHTML = `${data.longDescription.slice(0, 660)}`;
};

// dadea eroare la baza de date fara if
// poti sa stergi comentariul dupa ce il vezi :D
if (currentBookId) {
  const bookDetails = firebase
    .firestore()
    .collection("BookCollection")
    .doc(currentBookId)
    .get()
    .then((doc) => renderBookDetails(doc.data().element))
    .catch((err) => console.log(err));
}
