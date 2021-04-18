// reading data from database and filling the books collection

const booksCollection = document.querySelector('.collection');

const createParamasForDetailsPage = function(id) {
  let bookID = id;
  let params = new URLSearchParams();
  params.append('bookid', bookID);
  let url = 'bookDetails.html?' + params.toString();
  location.href = url;
};


const renderBook = function(data, id) {

  let bookCard = document.createElement('div');
  bookCard.className = 'collection-item';

  let bookImg = document.createElement('img');
  bookImg.className = 'item-img';
  bookImg.src = `${data.thumbnailUrl ? data.thumbnailUrl : "./assets/missingcover.jpg"}`;
  bookImg.alt = 'Book cover';

  let bookTitle = document.createElement('h6');
  bookTitle.className = 'item-title';
  bookTitle.innerHTML = `${data.title}`;

  let bookDescription = document.createElement('div');
  bookDescription.className = 'item-desc';
  bookDescription.innerHTML = `${data.longDescription ? data.longDescription.slice(0, 100) + '...' : 'Description unavailable'}`;

  let detailsBtn = document.createElement('a');
  detailsBtn.className = "borrow-btn";
  detailsBtn.innerHTML = "Details";
  
  detailsBtn.addEventListener('click', function() {
    createParamasForDetailsPage(id);
});


  bookCard.appendChild(bookImg);
  bookCard.appendChild(bookTitle);
  bookCard.appendChild(bookDescription);
  bookCard.appendChild(detailsBtn);

  return bookCard;
}


let booksList = [];

async function getDbCollection() {
  await firebase.firestore().collection('BookCollection').get().then(snapshot => {
    booksList = snapshot.docs.map(doc => (
      {
        id: doc.id,
        book: doc.data().element
      }
    ));    
  });
};

// function is called when page loads, to fill the collection 1st page
getDbCollection().then(() => getBooksPageList(start, itemsPerPage));


// passing params for details page

// const createParamasForDetailsPage = function(id) {
//   let bookID = id;
//   let params = new URLSearchParams();
//   params.append('bookid', bookID);
//   let url = 'bookDetails.html?' + params.toString();
//   location.href = url;
// };
//------------------------------------------------


function getBooksPageList(start, itemsNr) {
    let pageList = booksList.slice(start, start + itemsNr);
    pageList.forEach(bookItem => booksCollection.appendChild(renderBook(bookItem.book, bookItem.id)))
};


//-------------------------------------------------

// pagination

let currentPage = 1;
let itemsPerPage = 12;
let start = currentPage - 1;


const prevBtn = document.querySelector(".prev-page");
const nextBtn = document.querySelector(".next-page");
const displayedPageNr = document.querySelector(".displayed-pageNr");
displayedPageNr.textContent = currentPage;


function switchPage(direction) {
  if (direction === "next" && currentPage < Math.ceil(booksList.length / itemsPerPage)) {
      currentPage++;
      start += itemsPerPage;     
  } else if (direction === "prev" && currentPage > 1) {
      currentPage--;
      start -= itemsPerPage;
  }
      displayedPageNr.textContent = currentPage;
      booksCollection.innerHTML = "";
      getBooksPageList(start, itemsPerPage);  
}



  prevBtn.addEventListener('click', function(){
    switchPage("prev")
  });
  
  nextBtn.addEventListener('click', function(){
    switchPage("next")
  });



  

  