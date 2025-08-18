function validateUser() {
var phoneNumberPattern = /^[0-9]{10}$/;
var namepattern = /^[a-zA-Z-' ]+$/i;


    var name = $('#name').val();
    var contact = $('#contact').val();
    var email = $('#email').val();

    var address = $('#address').val();
    var user_name = $('#user_name').val();
    var password = $('#password').val();
    if (name === "") {
        alert("Please enter name");
        return false;
    }
    if (!namepattern.test(name)) {
        alert('Name should contain only contain letters and white spaces');

        return false;
    }

    if (contact === "" || contact.length !== 10 || isNaN(contact)) {
        alert("Please enter valid contact");
        return false;
    }
      if (!phoneNumberPattern.test(contact)) {
        alert("Invalid Phone number");
        return false;
    }

    if (email === "") {
        alert("Please enter email Id");
        return false;
    }

    if (!/(.+)@(.+){2,}\.(.+){2,}/.test(email)) {
        alert("Invalid email");
        return false;
    }


    if (address === "") {
        alert("Please enter your address");
        return false;
    }
    if (user_name === "") {
        alert("Please enter user name");
        return false;
    }
    if (password === "") {
        alert("Please enter password");
        return false;
    }
    return true;
}

function isEmail(email) {
    var regex = /^([a-zA-Z0-9_.+-])+\@(([a-zA-Z0-9-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    return regex.test(email);
}