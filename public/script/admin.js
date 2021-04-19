//addBookBtn is firstly grabbed in addBookModal.js

addBookBtn.addEventListener("click", () => {
  const addBookForm = document.querySelector(".add-book-form");
  if (addBookForm) {
    addBookTitle = document.querySelector(".add-book-title");
    addBookISBN = document.querySelector(".add-book-isbn");
    addBookPages = document.querySelector(".add-book-pages");
    addThumbnailURL = document.querySelector(".add-book-thumbnail-url");
    addBookAuthor = document.querySelector(".add-book-author");
    addBookDescription = document.querySelector(".add-book-description");
    addBookCategory = document.querySelector(".add-book-category");

    //add the newly submited book to BookCollection
    addBookForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let newBookRef = db.collection("BookCollection").doc();
      newBookRef
        .set({
          element: {
            authors: [addBookAuthor.value],
            borrowed: false,
            categories: [addBookCategory.value],
            isbn: addBookISBN.value,
            longDescription: addBookDescription.value,
            pageCount: addBookPages.value,
            thumbnailUrl: addThumbnailURL.value,
            title: addBookTitle.value,
          },
        })
        // add the newly submited book to the user that submited it , under the myBooks field
        .then(() => {
          db.collection("users")
            .doc(firebase.auth().currentUser.uid)
            .update({
              myBooks: firebase.firestore.FieldValue.arrayUnion(
                `${newBookRef.id}`
              ),
            });
        })
        .catch((err) => console.log(err));
    });
  }
});
