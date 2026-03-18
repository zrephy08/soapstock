$(document).ready(function() {
    $('#registerForm').on('submit', function(event) {
        event.preventDefault(); 

        var formData = {
            username: $("#registerUsername").val(),
            fname: $("#registerFname").val(),
            lname: $("#registerLname").val(),
            email: $("#registerEmail").val(),
            password: $("#registerPassword").val(),
            confpassword: $("#registerConfPassword").val()
        };

        console.log(formData);

        $.ajax({
            url: 'http://localhost/laundry/back-end/register.php', 
            type: 'POST',
            data: formData,
            dataType: 'json', 
            success: function(response) {
                if (response.status === 'success') {
                    alert(response.message); 
                    window.location.href = 'index.html';
                } else {
                    alert(response.message); 
                }
            },
            error: function(xhr, status, error) {
                console.error('AJAX Error:', error);
                alert('An unexpected error occurred. Please try again later.');
            }
        });
    });
});
