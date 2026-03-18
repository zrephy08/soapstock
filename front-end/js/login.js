$('#loginForm').on('submit', function (e) {
    e.preventDefault(); 

    var formData = {
        username: $("#loginUsername").val(),
        password: $("#loginPassword").val()
    };

    console.log(formData);

    $.ajax({
        url: 'http://localhost/laundry/back-end/login.php',
        type: 'POST',
        data: formData,
        dataType: 'json',
        success: function (response) {
            if (response.status === 'success') {
                alert(response.message);

                const userId = response.data.user_id;
                const username = response.data.username;
                const role = response.data.role;

                console.log(role);

                setCookie('userId', userId, 1);
                setCookie('username', username, 1);
                setCookie('role', role, 1);

                window.location.href = "dashboard.html";
            } else {
                alert(response.message);
            }
        },
        error: function () {
            alert('An error occurred. Please try again.');
        }
    });
});
