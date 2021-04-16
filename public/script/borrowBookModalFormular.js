const getNowButton = document.querySelector('.getNowButton');
const createBorrowForm = function () {
    let modal_content = document.createElement("div");
    modal_content.className = "modal-borrow";
  
    let form = document.createElement("form");
    form.className="borrow-form";
    //form.addEventListener('submit',stayOnPage());
    

    let firstAndLastNameContainer = document.createElement('div');
    firstAndLastNameContainer.className  = 'container-of-two-inputs'

    let firstNameInput = document.createElement('input');
    firstNameInput.placeholder = 'First Name';
    firstNameInput.type = 'text';

    let lastNameInnput = document.createElement('input');
    lastNameInnput.placeholder = 'Last Name';
    lastNameInnput.type = 'text';

    let phoneNumerInput = document.createElement('input');
    // phoneNumerInput.name = 'phone';
    phoneNumerInput.type = 'text';
    phoneNumerInput.id = 'phone';

    let streetAdressInnput = document.createElement('input');
    streetAdressInnput.placeholder = 'Street Adress';
    streetAdressInnput.type = 'text';

    let cityAndStateContainer = document.createElement('div');
    cityAndStateContainer.className  = 'container-of-two-inputs'

    let cityInnput = document.createElement('input');
    cityInnput.placeholder = 'City';
    cityInnput.type = 'text';

    let stateProvinceInnput = document.createElement('input');
    stateProvinceInnput.placeholder = 'State / Province';
    stateProvinceInnput.type = 'text';

    let zipCodeInnput = document.createElement('input');
    zipCodeInnput.placeholder = 'Postal / Zip Code';
    zipCodeInnput.type = 'text';
    zipCodeInnput.pattern = "[0-9]*";

    let submitBorrwButton = document.createElement("button");
    submitBorrwButton.type = "submit";
    submitBorrwButton.innerText = "Borrow";
        
    firstAndLastNameContainer.appendChild(firstNameInput);
    firstAndLastNameContainer.appendChild(lastNameInnput);
    
    cityAndStateContainer.appendChild(cityInnput);
    cityAndStateContainer.appendChild(stateProvinceInnput);

    form.appendChild(firstAndLastNameContainer);
    form.appendChild(phoneNumerInput);
    form.appendChild(streetAdressInnput);
    form.appendChild(cityAndStateContainer);
    form.appendChild(zipCodeInnput);
    form.appendChild(submitBorrwButton);
    modal_content.appendChild(form);
    

    return modal_content;
  };
function creareInputNumberByCountry (){
    
     const phoneInputField = document.querySelector("#phone");

     const phoneInput = window.intlTelInput(phoneInputField, {
        preferredCountries: ["ro", "us", "uk", "de"],
        initialCountry: "ro",
        utilsScript:
          "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.8/js/utils.js",
       });
  
  }

  
  getNowButton.addEventListener('click', function(){
      
    createModal(createBorrowForm(), 'Borrow: '+document.querySelector('.book-title').innerHTML);
    creareInputNumberByCountry ();
    
    
    
    
    
   
 
  })
  // function stayOnPage(){
  //   let params = new URLSearchParams(window.location.search);
  //   const currentBookId = params.get('bookid');
  //   let url = 'bookDetails.html?' + params.toString();
  //   location.href = url;
  // }