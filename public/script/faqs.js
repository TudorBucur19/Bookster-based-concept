let openAnswer = document.querySelectorAll('.fa-arrow-down');
let closeAnswer = document.querySelectorAll('.fa-arrow-up');
// let openAnswer = document.querySelector('.fa-arrow-down');
// let closeAnswer = document.querySelector('.fa-arrow-up');
let answer = document.querySelector('#answ');


openAnswer.forEach(element=>{
    element.addEventListener('click', function(){
        element.parentElement.parentElement.parentElement.children[1].classList.toggle('hidden');
        element.classList.toggle('hidden');
        
        

    })
})
closeAnswer.forEach(element=>{
    element.addEventListener('click', function(){
        element.parentElement.parentElement.classList.toggle('hidden');
        element.parentElement.parentElement.parentElement.children[0].querySelector('i').classList.toggle('hidden');
    })
})




