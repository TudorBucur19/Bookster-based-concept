let modal_container = document.querySelector(".modal-container");
let closeModal = document.querySelector('.close-modal');

closeModal.addEventListener('click', function(){
     
    this.parentElement.parentElement.parentElement.style.display = "none";
})
window.onclick = function(e){
    if(e.target == modal_container)
    {
        modal_container.style.display = "none";
    }
}