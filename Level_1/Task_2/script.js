// Button Color Change

const colorButton = document.getElementById("colorButton");

colorButton.addEventListener("click", function(){

    colorButton.style.backgroundColor = "red";

});

// Greeting alert

function showGreeting(){

    const currentHour = new Date().getHours();

    if(currentHour<12){
        alert("Good Morning!");
    }
    else if(currentHour<18){
        alert("Good Afternoon!");
    }
    else{
        alert("Good Evening!");
    }
}

// Calculator

function addNumbers(){

    const number1 = 
          Number(document.getElementById("num1").value);

    const number2 = 
          Number(document.getElementById("num2").value);

    const sum = number1 + number2;

    document.getElementById("result").innerText = 
    "Result: " + sum;

}
