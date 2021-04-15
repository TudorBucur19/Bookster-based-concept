// reading data from database and filling the books collection

const booksCollection = document.querySelector('.collection');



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


const bookContent = firebase.firestore().collection('BookCollection').get().then(snapshot => {
    snapshot.docs.forEach(doc => {      
        booksCollection.appendChild(renderBook(doc.data().element, doc.id));
    })
});

const createParamasForDetailsPage = function(id) {
  let bookID = id;
  let params = new URLSearchParams();
  params.append('bookid', bookID);
  let url = 'bookDetails.html?' + params.toString();
  location.href = url;
}




