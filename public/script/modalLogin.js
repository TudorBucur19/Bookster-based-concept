let openLoginModal = document.querySelector(".login-button");

const createLoginModal = function(){
    let modal_content = document.createElement('div');
    modal_content.className = "modal-content-login";

    let usernameInput = document.createElement('input');
    usernameInput.type = 'text';
    usernameInput.placeholder = 'Username';

    let passwordInput = document.createElement('input');
    passwordInput.type = 'password';
    passwordInput.placeholder = 'Password';

    let questionPasswordForgottenParagraph = document.createElement('p');
    questionPasswordForgottenParagraph.innerHTML = 'Forgot your password?';

    let loginButton = document.createElement('button');
    loginButton.innerHTML = 'Login';

    let questionNewUserParagraph = document.createElement('p');
    questionNewUserParagraph.innerHTML = 'New user? Create an account';
    questionNewUserParagraph.addEventListener('click', ()=>{createModal(createRegisterModal(),"SignUp"); })

    modal_content.appendChild(usernameInput);
    modal_content.appendChild(passwordInput);
    modal_content.appendChild(questionPasswordForgottenParagraph);
    modal_content.appendChild(loginButton);
    modal_content.appendChild(questionNewUserParagraph);

    return modal_content;


} 
const createRegisterModal = function(){
    let modal_content = document.createElement('div');
    modal_content.className = "modal-content-login";

    let usernameInput = document.createElement('input');
    usernameInput.type = 'text';
    usernameInput.placeholder = 'Username';

    let emailInput = document.createElement('input');
    emailInput.type = 'text';
    emailInput.placeholder = 'E-mail';

    let passwordInput = document.createElement('input');
    passwordInput.type = 'password';
    passwordInput.placeholder = 'Password';

    let loginButton = document.createElement('button');
    loginButton.innerHTML = 'SignUp';

    let questionAlreadyHaveAccountParagraph = document.createElement('p');
    questionAlreadyHaveAccountParagraph.innerHTML = 'Already have an account? SignIn';
    questionAlreadyHaveAccountParagraph.addEventListener('click', ()=>{createModal(createLoginModal(),"LogIn"); })
    modal_content.appendChild(usernameInput);
    modal_content.appendChild(emailInput);
    modal_content.appendChild(passwordInput);
    modal_content.appendChild(loginButton);
    modal_content.appendChild(questionAlreadyHaveAccountParagraph);

    return modal_content;


} 
openLoginModal.addEventListener('click', function(){
    createModal(createLoginModal(),"LogIn");
 });