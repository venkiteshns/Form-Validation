document.addEventListener("DOMContentLoaded", () => {
  const tooltipTriggerList = document.querySelectorAll(
    '[data-bs-toggle="tooltip"]'
  );
  const tooltipList = [...tooltipTriggerList].map(
    (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)
  );

  const name = document.getElementById("inputName4");
  const email = document.getElementById("inputEmail4");
  const password = document.getElementById("inputPassword4");
  const phone = document.getElementById("inputPhone4");
  const city = document.getElementById("inputCity");
  const form = document.getElementById("validate-form");
  const status = document.getElementById("status");

  const pasShow = document.getElementById("pasShow");

  //errors start
  nameErr = document.getElementById("nameErr");
  emailErr = document.getElementById("emailErr");
  passErr = document.getElementById("passErr");
  phoneErr = document.getElementById("phoneErr");
  cityErr = document.getElementById("cityErr");
  //errors end

  const nameRegex = /^[A-Za-z]+( [A-Za-z]+)*$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  const phoneRegex = /^(\+91[\s-]?)?0?[6-9][0-9]{9}$/;
  const cityRegex = /^[A-Za-z]+(?: [A-Za-z]+)*$/;

  pasShow.addEventListener("mouseenter", function () {
    let text = password.value;
    if (password.type === "password") {
      password.type = "text";
      password.value = text;
    }
  });
  pasShow.addEventListener("mouseleave", function () {
    let text = password.value;
    if (password.type === "text") {
      password.type = "password";
      password.value = text;
    }
  });

  //name validation
  function validateName() {
    name_text = name.value.trim();
    if (name_text === "") {
      nameErr.innerText = "Name is mandatory!";
      nameErr.style.visibility = "visible";
      return false;
    }
    if (!nameRegex.test(name_text)) {
      nameErr.innerText = "Only alphabets and spaces are allowded!";
      nameErr.style.visibility = "visible";
      return false;
    }
    nameErr.innerText = "";
    nameErr.style.visibility = "hidden";
    return true;
  }

  //email validation
  function validateEmail() {
    email_text = email.value.trim();

    if (email_text === "") {
      emailErr.innerText = "E-mail is mandatory !";
      emailErr.style.visibility = "visible";
      return false;
    }
    if (!emailRegex.test(email_text)) {
      emailErr.innerText = "Please enter a valid email id !";
      emailErr.style.visibility = "visible";
      return false;
    }
    emailErr.innerText = "";
    emailErr.style.visibility = "hidden";
    return true;
  }

  //password  validation
  function validatePassword() {
    pass_text = password.value.trim();

    if (pass_text === "") {
      passErr.innerText = "Password is mandatory !";
      passErr.style.visibility = "visible";
      return false;
    }
    if (!passRegex.test(pass_text)) {
      passErr.innerText = "Please enter a valid password !";
      passErr.style.visibility = "visible";
      return false;
    }
    passErr.innerText = "";
    passErr.style.visibility = "hidden";
    return true;
  }

  //Phone number validation
  function validatePhone() {
    number = phone.value.trim();

    if (number === "") {
      phoneErr.innerText = "Phone number is mandatory !";
      phoneErr.style.visibility = "visible";
      return false;
    }
    if (!phoneRegex.test(number)) {
      phoneErr.innerText = "Please enter a valid phone number !";
      phoneErr.style.visibility = "visible";
      return false;
    }
    phoneErr.innerText = "";
    phoneErr.style.visibility = "hidden";
    return true;
  }

  //City name validation
  function validateCity() {
    city_name = city.value.trim();
    if (city_name === "") {
      cityErr.innerText = "City name is mandatory !";
      cityErr.style.visibility = "visible";
      return false;
    }
    if (!cityRegex.test(city_name)) {
      cityErr.innerText = "Please enter a valid city name !";
      cityErr.style.visibility = "visible";
      return false;
    }
    cityErr.innerText = "";
    cityErr.style.visibility = "hidden";
    return true;
  }


  //Validating on blur input
  name.addEventListener('blur',  validateName);
  email.addEventListener('blur', validateEmail);
  password.addEventListener('blur', validatePassword);
  phone.addEventListener('blur', validatePhone);
  city.addEventListener('blur', validateCity);

  //preventing submission without proper data
  form.addEventListener("submit", function (event) {
    
        event.preventDefault();

    const isValid = 
        validateName() &&
        validateEmail() &&
        validatePassword() &&
        validatePhone() && 
        validateCity() 
        console.log("SOMETHING!!");

    if(!isValid){
        console.log("false",isValid);
        
        return ;
    }
    console.log("Success",isValid);
    
    status.style.visibility='visible';
    status.innerText = "FORM SUCCESFULLY SUBMITTED "

    // setTimeout(() => {
    // }, 1500);
    form.submit();

    
  });

});
