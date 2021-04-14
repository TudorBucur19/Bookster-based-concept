const auth = firebase.auth();

const signedOut = document.querySelector(".signed-out");
const signedIn = document.querySelector(".signed-in");

const loginBtn = document.querySelector(".login-button");
const signOutBtn = document.querySelector(".sign-out-btn");

const googleProvider = new firebase.auth.GoogleAuthProvider(); //google provider for google auth

loginBtn.addEventListener("click", () => {
  const googleLogin = document.querySelector(".google-auth");
  const loginMessage = document.querySelector(".login-message");
  const newUserParagraph = document.querySelector(".new-user-paragraph");
  const formLogin = document.querySelector(".login-form");

  //register
  newUserParagraph.addEventListener("click", () => {
    const formRegister = document.querySelector(".register-form");
    const usernameInput = document.querySelector(".username-register");
    const emailInput = document.querySelector(".email-register");
    const passInput = document.querySelector(".password-register");
    const registerMessage = document.querySelector(".register-message");

    formRegister.addEventListener("submit", (e) => {
      e.preventDefault();
      firebase
        .auth()
        .createUserWithEmailAndPassword(emailInput.value, passInput.value)
        .then(() => {
          firebase
            .auth()
            .currentUser.updateProfile({
              displayName: `${usernameInput.value}`,
              photoURL: "https://i.imgur.com/Oiwv0zA.png",
            })
            .then(() => {
              loggedIn = true;
              location.reload();
            });
        })
        .catch((err) => {
          registerMessage.classList.add("failed-login");
          registerMessage.innerText = err.message;
        });
    });
  });

  //email password login
  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = document.querySelector(".email-login");
    const passwordInput = document.querySelector(".password-login");
    firebase
      .auth()
      .signInWithEmailAndPassword(emailInput.value, passwordInput.value)
      .then(() => {
        googleLogin.style.display = "none";
        loginMessage.classList.remove("failed-login");
        loginMessage.classList.add("success-login");
        loginMessage.innerHTML = `<p>Successfully logged in !</p>`;
        loggedIn = true;
      })
      .catch((err) => {
        loginMessage.classList.remove("success-login");
        loginMessage.classList.add("failed-login");
        loginMessage.innerText = `${err.message}`;
      });
  });

  //google login
  googleLogin.addEventListener("click", () => {
    auth
      .signInWithPopup(googleProvider)
      .then(() => {
        googleLogin.style.display = "none";
        loginMessage.classList.remove("failed-login");
        loginMessage.classList.add("success-login");
        loginMessage.innerHTML = `<p>Successfully logged in !</p>`;
        loggedIn = true;
      })
      .catch((err) => {
        loginMessage.classList.remove("success-login");
        loginMessage.classList.add("failed-login");
        loginMessage.innerText = `${err.message}`;
      });
  });
});

signOutBtn.addEventListener("click", () => {
  auth.signOut();
  location.reload();
});

const userIcon = document.querySelector(".user-icon");
const userName = document.querySelector(".user-name");

auth.onAuthStateChanged((user) => {
  // is logged in
  if (user) {
    signedOut.hidden = true;
    signedIn.hidden = false;
    userIcon.style.backgroundImage = `url('${user.photoURL}')`;

    userName ? (userName.innerText += ` ${user.displayName}`) : null; // to prevent an error if we are on another page than profile.html and the userName is not defined
    console.log("accesed");
  }
  //is NOT logged in
  else {
    signedOut.hidden = false;
    signedIn.hidden = true;
    if (window.location.pathname === "/baNaNa/public/profile.html") {
      console.log("restricted");
    }
  }
});

userIcon.addEventListener("click", () => {
  window.location.replace("http://127.0.0.1:5500/baNaNa/public/profile.html");
});
