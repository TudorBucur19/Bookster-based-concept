// reading data from database and filling the books collection

const booksCollection = document.querySelector(".collection");

const renderBook = function (data, id) {
  let bookCard = document.createElement("div");
  bookCard.className = "collection-item";

  let bookImg = document.createElement("img");
  bookImg.className = "item-img";
  bookImg.src = `${
    data.thumbnailUrl ? data.thumbnailUrl : "./assets/missingcover.jpg"
  }`;
  bookImg.alt = "Book cover";

  let bookTitle = document.createElement("h6");
  bookTitle.className = "item-title";
  bookTitle.innerHTML = `${data.title}`;

  let bookDescription = document.createElement("div");
  bookDescription.className = "item-desc";
  bookDescription.innerHTML = `${
    data.longDescription
      ? data.longDescription.slice(0, 100) + "..."
      : "Description unavailable"
  }`;

  let detailsBtn = document.createElement("a");
  detailsBtn.className = "borrow-btn";
  detailsBtn.innerHTML = "Details";

  detailsBtn.addEventListener("click", function () {
    createParamasForDetailsPage(id);
  });

  bookCard.appendChild(bookImg);
  bookCard.appendChild(bookTitle);
  bookCard.appendChild(bookDescription);
  bookCard.appendChild(detailsBtn);

  return bookCard;
};

let booksList = [];

function getBooksList(start, end) {
  firebase
    .firestore()
    .collection("BookCollection")
    .get()
    .then((snapshot) => {
      booksList = snapshot.docs.map((doc) => ({
        id: doc.id,
        book: doc.data().element,
      }));
      let bookCollectionAux = document.createElement("div");
      bookCollectionAux.className = "collection";
      console.log(booksList);
      for (let i = start; i <= end; i++) {
        bookCollectionAux.appendChild(
          renderBook(booksList[i].book, booksList[i].id)
        );
      }
      booksCollection.innerHTML = "";
      booksCollection.appendChild(bookCollectionAux);
    });
}

let currentPage = 1;
let itemsPerPage = 12;
let start = currentPage - 1;
let end = itemsPerPage - 1;

// function is called when page loads, to fill the collection 1st page
getBooksList(start, end);

// may be optimized
function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    start -= itemsPerPage;
    end = start + itemsPerPage - 1;
    displayedPage.textContent = currentPage;
    getBooksList(start, end);
  }
}

function nextPage() {
  if (currentPage < Math.ceil(booksList.length / itemsPerPage)) {
    currentPage++;
    start += itemsPerPage;
    end += itemsPerPage;
    end = end > booksList.length - 1 ? booksList.length - 1 : end;
    displayedPage.textContent = currentPage;
    getBooksList(start, end);
  }
}

const prevBtn = document.querySelector(".prev-page");
const nextBtn = document.querySelector(".next-page");
const displayedPage = document.querySelector(".displayed-page");
displayedPage.textContent = currentPage;

prevBtn.addEventListener("click", function () {
  prevPage();
});

nextBtn.addEventListener("click", function () {
  nextPage();
});

// passing params for details page

const createParamasForDetailsPage = function (id) {
  let bookID = id;
  let params = new URLSearchParams();
  params.append("bookid", bookID);
  let url = "bookDetails.html?" + params.toString();
  location.href = url;
};

// const getBooksList = async () => {
//   let booksRef = firebase.firestore().collection('BookCollection');
//   let books = await booksRef.get();
//   console.log(books.docs);
//   booksList =  books.docs.map((doc) => (
//     {
//         id: doc.id,
//         book: doc.data().element
//     })
//   )
//   return booksList;

// }
//  console.log(getBooksList());
