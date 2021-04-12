let openLoginModal = document.querySelector(".login-button");
let modal_container = document.getElementById("modal_container");
let closeModal = document.querySelector('.close-modal');

openLoginModal.addEventListener('click', function(){
    modal_container.style.display = "flex";
    
 })
 closeModal.addEventListener('click', function(){
     
     this.parentElement.parentElement.parentElement.style.display = "none";
 })
 window.onclick = function(e){
     if(e.target == modal_container)
     {
         modal_container.style.display = "none";
     }
 }
