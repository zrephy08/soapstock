$(document).ready(function() {
    let customerId = null; 

    $('#customers-table').DataTable({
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
            "url": "/laundry/back-end/customers/fetch-customers.php",  
            "type": "GET",
            "dataSrc": "data", 
            "error": function(xhr, error, code) {
                console.error("DataTables error: ", error, xhr.responseText);
            }
        },
        "columns": [
            { "data": "customer_id" },
            { "data": "name" },
            { "data": "phone_num" },
            { "data": "address" },
            {
                "data": null,
                "render": function(data, type, row) {
                     return `<button class="btn btn-primary btn-sm edit-btn" data-id="${row.customer_id}" id="edit-customer-btn">Edit</button>
                             <button class="btn btn-danger btn-sm delete-btn" data-id="${row.customer_id}">Delete</button>`;
                }
            }
        ]
    });

    $('#customers-table').on('click', '.edit-btn', function() {
        $('#editCustomerModal').modal('show').removeAttr('inert');
    });

    $('#add-customer-btn').on('click', function() {
        $('#addCustomerModal').modal('show').removeAttr('inert');
    });

    // Close modals
    $('.close, .btn-secondary').on('click', function() {
        $('#addCustomerModal').modal('hide').attr('inert', 'true');
        $('#editCustomerModal').modal('hide').attr('inert', 'true');
    });

    $('#submit-add-customer').on('click', function(e) {
        e.preventDefault();

        console.log($('input[name="customer-address"]').val());
        const formData = {
            name: $('input[name="customer-name"]').val(), 
            phone_num: $('input[name="customer-phone"]').val(),    
            address: $('textarea[name="customer-address"]').val()    
        };

        console.log(formData);
    
        // Validate that required fields are filled
        if (!formData.name || !formData.address || !formData.phone_num) {
            alert('Please fill in all required fields.');
            return;
        }
    
        // Make an AJAX request to add the customer
        $.ajax({
            url: '/laundry/back-end/customers/add-customers.php', 
            type: 'POST',
            data: formData,
            success: function(response) {
                const data = JSON.parse(response);
                alert(data.message);

                const loggedUserID = getCookie('userId');

                // Log activity
                $.ajax({
                    url: '/laundry/back-end/record-activity.php',
                    type: 'POST',
                    data: {
                        user_id: loggedUserID,
                        action: `Added a customer: ${formData.name}`
                    },
                    success: function(logResponse) {
                        console.log('Activity logged successfully.');
                    },
                    error: function(xhr, status, error) {
                        console.error('Error logging activity:', error);
                    }
                });

                window.location.href = 'customers.html';  // Redirect after success
            },
            error: function(xhr, status, error) {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            }
        });
    });

    $('#customers-table').on('click', '.edit-btn', function() {
        customerId = $(this).data('id'); 

        $.ajax({
            url: `/laundry/back-end/customers/fetch-customers.php?id=${customerId}`,
            type: 'GET',
            success: function (response) {
                $('#edit-customer-name').val(response.data[0].name);
                $('#edit-customer-phone').val(response.data[0].phone_num);
                $('#edit-customer-address').val(response.data[0].address);
    
                // Open the modal
                $('#editCustomerModal').modal('show');
            },
            error: function (xhr, status, error) {
                console.error('Error fetching customer data:', error);
                alert('An error occurred. Please try again.');
            }
        });
    });
    
    $('#submit-edit-customer').on('click', function(e) {
        e.preventDefault();
    
        const formData = {
            customer_id: customerId,
            name: $('#edit-customer-name').val(),
            phone_num: $('#edit-customer-phone').val(),
            address: $('#edit-customer-address').val()
        };
    
        $.ajax({
            url: '/laundry/back-end/customers/edit-customer.php', 
            type: 'POST',
            data: formData,
            success: function(response) {
                const data = JSON.parse(response);
                alert(data.message);

                const loggedUserID = getCookie('userId');

                // Log activity
                $.ajax({
                    url: '/laundry/back-end/record-activity.php',
                    type: 'POST',
                    data: {
                        user_id: loggedUserID,
                        action: `Updated a customer: ${formData.name}`
                    },
                    success: function(logResponse) {
                        console.log('Activity logged successfully.');
                    },
                    error: function(xhr, status, error) {
                        console.error('Error logging activity:', error);
                    }
                });

                window.location.href = 'customers.html';  // Redirect after success
            },
            error: function(xhr, status, error) {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            }
        });
    });    

    $('#customers-table').on('click', '.delete-btn[data-id]', function () {
        customerId = $(this).data('id'); 
        const table = $('#customers-table').DataTable();

        const rowElement = $(this).closest('tr'); // Closest parent row
        const row = table.row(rowElement.hasClass('child') ? rowElement.prev() : rowElement);
    
        const rowData = row.data();

        const name = rowData.name;
        
        if (confirm("Are you sure you want to delete this customer?")) {
            $.ajax({
                url: '/laundry/back-end/customers/delete-customer.php?id=' + customerId, 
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
                            action: `Deleted a customer: ${name}`
                        },
                        success: function(logResponse) {
                            console.log('Activity logged successfully.');
                        },
                        error: function(xhr, status, error) {
                            console.error('Error logging activity:', error);
                        }
                    });

                    window.location.href = 'customers.html';
                },
                error: function (xhr, status, error) {

                    let errorMessage;
                    const errorData = JSON.parse(xhr.responseText);

                    alert(errorData.message);
                }
            });
        }
    });    
    
});
