
window.addEventListener("load", function () {
   // COMPLETE INITIALISATION CODE HERE
   // ADD NECESSARY FUNCTIONS HERE

   //C. Add blur function to password field. GREEN if 8 or more characters, RED if less than 8 characters 
   //D. Add blue function to Authorentication Code. if 2 digit = GREEN, else RED
   //C+D : declare var to store reference to password field and Authentication Code
   var userInput = document.getElementById("passW");  
   var authCode = document.getElementsByClassName("AuthenticationCode"); //.getElementById cant group by class name, so use getElementByClassName to get all 3 Authentication Code fields
   var submitBtn = document.getElementById("submitBtn");

   userInput.focus();  //set input focus to password field when page is loaded


   submitBtn.addEventListener("click", function (event) {

      event.preventDefault();
      var allValid = true; //declare var to track if form is valid or not


      //Password In/Valid 
      if(userInput.value.length >= 8){ //check if password field contains 8 or more characters, green if yes, red if not (Valid=green, Invalid=red) callss to CSS classes to change background color
         userInput.classList.add("valid");
         userInput.classList.remove("invalid"); 

      } else { 
         userInput.classList.add("invalid");
         userInput.classList.remove("valid");
         allValid = false; //else set false 


      }

      //Authentication Code In/Valid
      for (var i = 0; i < authCode.length; i++) { //loop through each Authentication Code field to check if it contains exactly 2 characters, green if yes, red if not
         if(authCode[i].value.length === 2){
            authCode[i].classList.add("valid"); 
            authCode[i].classList.remove("invalid");

         } else {
            authCode[i].classList.add("invalid");
            authCode[i].classList.remove("valid");
            allValid = false;
         }

      }

      //E. f. If there are any incorrect fields, do not submit the page. 
      if (allValid) {
         alert("Transaction Confirmed");
      } else {
         alert("Please correct the errors in the form");
      }
   });
   
});




//OLD VERSION 2----

   //Password Red/Green
//   userInput.addEventListener("blur", function () { //add blur event listener to password field

//      if(userInput.value.length >= 8){ //check if password field contains 8 or more characters, green if yes, red if not
//         userInput.classList.add("valid");
//      } else {
//         userInput.classList.add("invalid");
//     }   
//   });

//   //AuthCode Red/Green
//   for (var i = 0; i < authCode.length; i++) { //add loop to add blur event listener to each Authentication Code field  
//
//      authCode[i].addEventListener("blur", function () {

//         if (this.value.length === 2) { //check if Authentication Code field contains exactly 2 characters, green if yes, red if not
//            this.classList.add("valid");
//         } else {
//            this.classList.add("invalid");
//         }
//      });
//   }



//OLD VERSION 1----

//   userInput.addEventListener("blur", function () {   //add blur event listener to password field

//      if(userInput.value.length >= 8){    //check if password field contains 8 or more characters, green if yes, red if not
//         userInput.style.backgroundColor = "green";
//      } else {
//         userInput.style.backgroundColor = "red";
//     }
//   });

//  for (var i = 0; i < authCode.length; i++) { //add loop to add blur event listener to each Authentication Code field

//      authCode[i].addEventListener("blur", function () {
//         if (this.value.length === 2) {    //check if Authentication Code field contains exactly 2 characters, green if yes, red if not
//            this.style.backgroundColor = "green";
//         } else {
//            this.style.backgroundColor = "red";
//         }
//      });
//   }
//