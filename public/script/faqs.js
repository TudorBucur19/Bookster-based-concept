let openAnswer = document.querySelector('.fa-arrow-down');
let closeAnswer = document.querySelector('.fa-arrow-up');
let answer = document.querySelector('#answ');

openAnswer.addEventListener('click', function() {
    answer.classList.remove("hidden");
    answer.classList.add("answer-comp");
    openAnswer.classList.toggle("hidden");
})

closeAnswer.addEventListener('click', function() {
    answer.classList.remove("answer-comp");
    answer.classList.add("hidden");
    openAnswer.classList.toggle("hidden");
});



