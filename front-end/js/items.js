$(document).ready(function() {
    let itemId = null; 

    $('#items-table').DataTable({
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
            "url": "/laundry/back-end/items/fetch-items.php",  
            "type": "GET",
            "dataSrc": "data", 
            "error": function(xhr, error, code) {
                console.error("DataTables error: ", error, xhr.responseText);
            }
        },
        "columns": [
            { "data": "item_id" }, 
            { "data": "order_id" }, 
            { "data": "item_desc" },  
            { "data": "quantity" },
            { "data": "weight" },    
            { "data": "price" },    
            {
                "data": null,
                "render": function(data, type, row) {
                     return `<button class="btn btn-primary btn-sm edit-btn" data-id="${row.item_id}" id="edit-item-btn">Edit</button>
                             <button class="btn btn-danger btn-sm delete-btn" data-id="${row.item_id}">Delete</button>`;
                }
            }
        ]
    });

    $('#items-table').on('click', '.edit-btn', function() {
        // Open the edit modal
        itemId = $(this).data('id');
        $('#editItemModal').modal('show').removeAttr('inert');
    });

    $('#add-item-btn').on('click', function() {
        // Open the add item modal
        $('#addItemModal').modal('show').removeAttr('inert');
    });

    // Close modals
    $('.close, .btn-secondary').on('click', function() {
        $('#addItemModal').modal('hide').attr('inert', 'true');
        $('#editItemModal').modal('hide').attr('inert', 'true');
    });

////////////////////////////////////////////////////////////////////////////////////////////////
                /// Add item features ///
////////////////////////////////////////////////////////////////////////////////////////////////

    const pricePerKg = 3;  

    //auto calculate price by listening the input
    $('input[name="item-weight"]').on('input', function(e) {
        e.preventDefault();
        const weight = parseFloat($(this).val());
        const quantity = parseInt($('input[name="item-quantity"]').val());

        // Ensure the weight is a valid number
        if (!isNaN(weight) && weight > 0) {
            const totalPrice = weight * quantity * pricePerKg;  
            $('input[name="item-price"]').val(totalPrice.toFixed(2));  // Display the calculated price in the price input
        } else {
            $('input[name="item-price"]').val(''); 
        }
    });
    
    //auto calculate price by listening the input
    $('input[name="item-quantity"]').on('input', function(e) {
        e.preventDefault();
        const weight = parseFloat($('input[name="item-weight"]').val());
        const quantity = parseInt($(this).val());

        if (!isNaN(quantity) && quantity > 0) {
            const totalPrice = weight * quantity * pricePerKg;
            $('input[name="item-price"]').val(totalPrice.toFixed(2));  // Display the calculated price in the price input
        } else {
            $('input[name="item-price"]').val('');  
        }
    });
    
    $('#submit-add-item').on('click', function(e) {
        e.preventDefault();

        const formData = {
            order_id: $('select[name="order-id"]').val(),
            item_desc: $('input[name="item-desc"]').val(),
            quantity: $('input[name="item-quantity"]').val(),
            weight: $('input[name="item-weight"]').val(),
            price: $('input[name="item-price"]').val() 
        };

        console.log(formData);

        if (!formData.order_id || !formData.item_desc || !formData.quantity || !formData.weight || !formData.price) {
            alert('Please fill in all required fields.');
            return;
        }

        $.ajax({
            url: '/laundry/back-end/items/add-item.php', 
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
                        action: `Added a laundry item: ${formData.item_desc}`
                    },
                    success: function(logResponse) {
                        console.log('Activity logged successfully.');
                    },
                    error: function(xhr, status, error) {
                        console.error('Error logging activity:', error);
                    }
                });

                window.location.href = 'items.html'; 
            },
            error: function(xhr, status, error) {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            }
        });
    });

////////////////////////////////////////////////////////////////////////////////////////////////
                /// Edit item features ///
////////////////////////////////////////////////////////////////////////////////////////////////

    $('#items-table').on('click', '.edit-btn', function() {
        itemId = $(this).data('id'); 

        $.ajax({
            url: `/laundry/back-end/items/fetch-items.php?id=${itemId}`, 
            type: 'GET',
            success: function(response) {
                $('#edit-item-desc').val(response.data[0].item_desc);
                $('#edit-item-quantity').val(response.data[0].quantity);
                $('#edit-item-weight').val(response.data[0].weight);
                $('#edit-item-price').val(response.data[0].price);

                // Open the modal
                $('#editItemModal').modal('show');
            },
            error: function(xhr, status, error) {
                console.error('Error fetching item data:', error);
                alert('An error occurred. Please try again.');
            }
        });
    });

    //auto calculate price by listening the input
    $('input[name="edit-item-weight"]').on('input', function(e) {
        e.preventDefault();
        const weight = parseFloat($(this).val());
        const quantity = parseInt($('input[name="edit-item-quantity"]').val());
        
        if (!isNaN(weight) && weight > 0) {
            const totalPrice = weight * quantity * pricePerKg; 
            $('input[name="edit-item-price"]').val(totalPrice.toFixed(2));  // Display the calculated price in the price input
        } else {
            $('input[name="edit-item-price"]').val('');  
        }
    });

    //auto calculate price by listening the input
    $('input[name="edit-item-quantity"]').on('input', function(e) {
        e.preventDefault();
        const weight = parseFloat($('input[name="edit-item-weight"]').val());
        const quantity = parseInt($(this).val());
        
        if (!isNaN(quantity) && quantity > 0) {
            const totalPrice = weight * quantity * pricePerKg; 
            $('input[name="edit-item-price"]').val(totalPrice.toFixed(2));  // Display the calculated price in the price input
        } else {
            $('input[name="edit-item-price"]').val(''); 
        }
    });

    $('#submit-edit-item').on('click', function(e) {
        e.preventDefault();

        const formData = {
            item_id: itemId,
            item_desc: $('#edit-item-desc').val(),
            quantity: $('#edit-item-quantity').val(),
            weight: $('#edit-item-weight').val(),
            price: $('#edit-item-price').val()
        };

        $.ajax({
            url: '/laundry/back-end/items/edit-item.php',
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
                        action: `Updated a laundry item: ${formData.item_desc}`
                    },
                    success: function(logResponse) {
                        console.log('Activity logged successfully.');
                    },
                    error: function(xhr, status, error) {
                        console.error('Error logging activity:', error);
                    }
                });

                window.location.href = 'items.html';
            },
            error: function(xhr, status, error) {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            }
        });
    });

    $('#items-table').on('click', '.delete-btn[data-id]', function () {
        const itemId = $(this).data('id');
        const table = $('#items-table').DataTable();

        const rowElement = $(this).closest('tr'); // Closest parent row
        const row = table.row(rowElement.hasClass('child') ? rowElement.prev() : rowElement);
    
        const rowData = row.data();

        const itemName = rowData.item_desc;
        
        if (confirm("Are you sure you want to delete this item?")) {
            $.ajax({
                url: '/laundry/back-end/items/delete-item.php?id=' + itemId, 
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
                            action: `Deleted a laundry item: ${itemName}`
                        },
                        success: function(logResponse) {
                            console.log('Activity logged successfully.');
                        },
                        error: function(xhr, status, error) {
                            console.error('Error logging activity:', error);
                        }
                    });

                    window.location.href = 'items.html'; 
                },
                error: function (xhr, status, error) {
                    console.error('Error occurred:', xhr, status, error);
                    alert('Error occurred while deleting item. Please try again.');
                }
            });
        }
    });    
});
