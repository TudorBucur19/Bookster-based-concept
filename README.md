# baNaNa

`baNaNa` is a multi-page web application for browsing and borrowing books online. The project is presented in the UI as `Bookster` and includes book discovery, book details, user authentication, profile management, wish lists, and borrowing flows backed by Firebase.

## Description

The app is built as a front-end-first library experience where users can:

- browse a book collection
- view individual book details
- sign up or log in with email/password or Google
- borrow books and manage borrowed titles
- maintain a personal wishlist and profile data

The project uses Firebase services for authentication, Firestore data storage, hosting, and related project rules/configuration.

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla JS)
- SCSS
- Firebase Authentication
- Cloud Firestore
- Firebase Hosting
- Firebase Emulator Suite
- Google Fonts
- Font Awesome

## Project Structure

- `public/` contains the application pages, assets, styles, and browser-side scripts
- `public/script/` contains the app logic for auth, books, profile, carousel, and modal flows
- `public/styles/` contains the compiled CSS and SCSS source files
- `firebase.json`, `firestore.rules`, and `storage.rules` contain the Firebase configuration
