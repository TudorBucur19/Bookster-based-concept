// reading data from database and filling the books collection

const booksCollection = document.querySelector('.collection');

const renderBook = function(data) {
    const html = `
        <div class="collection-item">
          <img class="item-img" src="${data.thumbnailUrl ? data.thumbnailUrl : "./assets/missingcover.jpg"}" alt="book cover">
          <h6 class="item-title">${data.title}</h6>
          <div class="item-desc">
            ${data.shortDescription ? data.shortDescription.slice(0, 90) + '...' : 'Description unavailable'}
          </div>
          <a class="borrow-btn" href="./bookDetails.html">Details</a>
        </div>
    `
    booksCollection.insertAdjacentHTML('beforeend', html);
}


firebase.firestore().collection('BookCollection').get().then(snapshot => {
    snapshot.docs.forEach(doc => {
        renderBook(doc.data().element);
    })
})