$(document).ready(function() {
    let userId = null;
    
    $('#user-table').DataTable({
        "responsive": true,
        "pageLength": 5,
        "searching": true,
        "lengthChange": false,
        "ordering": true,
        "language": {
            "info": "",  
            "infoEmpty": "", 
            "infoFiltered": ""  
        },
        "ajax": {
            "url": "/laundry/back-end/users/fetch-user.php", 
            "type": "GET",
            "dataSrc": "data",  
            "error": function(xhr, error, code) {
                console.error("DataTables error: ", error, xhr.responseText);
            }
        },
        "columns": [
            { "data": "user_id" },
            { "data": "username" },
            { "data": "password" },
            { "data": "full_name" },
            { "data": "email" },
            { "data": "role" },
            {
                "data": null,
                "render": function(data, type, row) {
                     return `<button class="btn btn-primary btn-sm edit-btn" data-id="${row.user_id}" id="edit-user-btn">Edit</button>
                            <button class="btn btn-danger btn-sm delete-btn" data-id="${row.user_id}">Delete</button>`;
                }
            }
        ],
        "columnDefs": [
            {
                "targets": [2],  // This is the column index for the "Password" column
                "visible": false
            }
        ]
    });

    $('#add-user-btn').on('click', function() {
        $('#addUserModal').modal('show').removeAttr('inert');
    });

    $('#user-table').on('click', '.edit-btn', function() {
        $('#editUserModal').modal('show').removeAttr('inert');
    });

    $('.close, .btn-secondary').on('click', function() {
        $('#addUserModal').modal('hide').attr('inert', 'true');
        $('#editUserModal').modal('hide').attr('inert', 'true');
    });

    $('#submit-add-user').on('click', function(e) {
        e.preventDefault();

        const pass = $('input[name="password"]').val();
        const confpass = $('input[name="conf-password"]').val();
        
        // Check if the passwords match
        if (pass !== confpass) {
            alert('Passwords do not match!');
            return;
        }

        const formData = {
            username: $('input[name="username"]').val(),  
            fname: $('input[name="first-name"]').val(),  
            lname: $('input[name="last-name"]').val(), 
            email: $('input[name="email"]').val(),        
            role: $('select[name="role"]').val(),          
            password: pass                              
        };

        $.ajax({
            url: '/laundry/back-end/users/add-user.php', 
            type: 'POST',
            data: formData,
            success: function(response) {
                const data = JSON.parse(response);
                console.log(data.message);
                alert(data.message);

                const loggedUserID = getCookie('userId');

                // Log activity
                $.ajax({
                    url: '/laundry/back-end/record-activity.php',
                    type: 'POST',
                    data: {
                        user_id: loggedUserID,
                        action: `Added a new user account: ${formData.username}`
                    },
                    success: function(logResponse) {
                        console.log('Activity logged successfully.');
                    },
                    error: function(xhr, status, error) {
                        console.error('Error logging activity:', error);
                    }
                });

                window.location.href = 'user.html';
            },
            error: function(xhr, status, error) {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            }
        });
    });

    $('#user-table').on('click', '.edit-btn', function() {
        userId = $(this).data('id'); 

        $.ajax({
            url: `/laundry/back-end/users/fetch-user.php?id=${userId}`,
            type: 'GET',
            success: function (response) {

                $('#edit-username').val(response.data[0].username);
                $('#edit-first-name').val(response.data[0].first_name);
                $('#edit-last-name').val(response.data[0].last_name);
                $('#edit-email').val(response.data[0].email);
                $('#edit-role').val(response.data[0].role);

                // Open the modal
                $('#editUserModal').modal('show');
            },
            error: function (xhr, status, error) {
                console.error('Error fetching user data:', error);
                alert('An error occurred. Please try again.');
            }
        });
    });

    $('#submit-edit-user').on('click', function(e) {
        e.preventDefault();

        const pass = $('#edit-password').val();  
        const confpass = $('#edit-conf-password').val(); 
        
        // Check if the passwords match
        if (pass !== confpass) {
            alert('Passwords do not match!');
            return;
        }

        const formData = {
            user_id: userId,
            username: $('#edit-username').val(),  
            fname: $('#edit-first-name').val(),  
            lname: $('#edit-last-name').val(),  
            email: $('#edit-email').val(),        
            role: $('#edit-role').val(),          
            password: pass                        
        };

        console.log("Form Data Sent:", formData); // Log form data to debug

        $.ajax({
            url: '/laundry/back-end/users/edit-user.php', 
            type: 'POST', 
            data: formData, 
            success: function(response) {

                const data = JSON.parse(response);
                console.log(data.message);
                alert(data.message);

                const loggedUserID = getCookie('userId');

                // Log activity
                $.ajax({
                    url: '/laundry/back-end/record-activity.php',
                    type: 'POST',
                    data: {
                        user_id: loggedUserID,
                        action: `Updated a user account information: ${formData.username}`
                    },
                    success: function(logResponse) {
                        console.log('Activity logged successfully.');
                    },
                    error: function(xhr, status, error) {
                        console.error('Error logging activity:', error);
                    }
                });

                window.location.href = 'user.html';
            },
            error: function(xhr, status, error) {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            }
        });
    });  

    $('#user-table').on('click', '.delete-btn[data-id]', function () {
        const userId = $(this).data('id'); 
        const table = $('#user-table').DataTable();

        const rowElement = $(this).closest('tr'); // Closest parent row
        const row = table.row(rowElement.hasClass('child') ? rowElement.prev() : rowElement);
    
        const rowData = row.data();

        const username = rowData.username;
        
        if (confirm("Are you sure you want to delete this user?")) {
            $.ajax({
                url: '/laundry/back-end/users/delete-user.php?id=' + userId, 
                type: 'GET',
                success: function (response) {
                    const data = JSON.parse(response);
                    alert(data.message);

                    const loggedUserID = getCookie('userId');

                    // Log activity
                    $.ajax({
                        url: '/laundry/back-end/record-activity.php',
                        type: 'POST',
                        data: {
                            user_id: loggedUserID,
                            action: `Deleted a user account: ${username}`
                        },
                        success: function(logResponse) {
                            console.log('Activity logged successfully.');
                        },
                        error: function(xhr, status, error) {
                            console.error('Error logging activity:', error);
                        }
                    });

                    window.location.href = 'user.html';
                },
                error: function (xhr, status, error) {
                    console.error('Error occurred:', xhr, status, error);
                    alert('Error occurred while deleting user. Please try again.');
                }
            });
        }
    });
});