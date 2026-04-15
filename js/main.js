
let firstP = document.getElementById('firstP');
let secondP = document.getElementById('secondP');
let thirdP = document.getElementById('thirdP');
let result = document.getElementById('result');


let errorMsg = document.createElement('p');
errorMsg.classList.add('text-danger');
errorMsg.style.textAlign = 'center';
document.querySelector('.card').appendChild(errorMsg);

document.getElementById('myForm').addEventListener('submit', function (e) {
    e.preventDefault();

    //  reset
    errorMsg.innerHTML = '';
    result.classList.remove('text-danger');

    firstP.innerHTML = '';
    secondP.innerHTML = '';
    thirdP.innerHTML = '';

    let input = document.getElementById('year').value;

    // if input without value  
    if (input === '') {
        errorMsg.innerHTML = '⚠️ please select a date';
        return;
    }
   
// today's date
    let today = new Date();

// user's entered date 
    let userDate = new Date(input);


 if (today<userDate) {
        errorMsg.innerHTML = '⚠️ you must enter a date before today';
        return;
    }
  

    // age calculate
    let diff = today - userDate;
    let ageDate = new Date(diff);

    let years = ageDate.getUTCFullYear() - 1970;
    let months = ageDate.getUTCMonth();
    let days = ageDate.getUTCDate() - 1;

    // result 
    firstP.innerHTML = '🎉 ' + years + ' years';
    secondP.innerHTML = '🗓️ ' + months + ' months';
    thirdP.innerHTML = '⌛ ' + days + ' days';
});