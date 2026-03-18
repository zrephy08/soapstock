$(document).ready(function() {
    let orderId = null; 

    $('#orders-table').DataTable({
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
            "url": "/laundry/back-end/orders/fetch-orders.php", 
            "type": "GET",
            "dataSrc": "data",
            "error": function(xhr, error, code) {
                console.error("DataTables error: ", error, xhr.responseText);
            }
        },
        "columns": [
            { "data": "order_id" },    
            { "data": "name" },   
            { "data": "order_date" },    
            { "data": "status" },
            { "data": "total_amount" },         
            {
                "data": null,
                "render": function(data, type, row) {
                    return `<button class="btn btn-primary btn-sm edit-btn" data-id="${row.order_id}" id="edit-order-btn">Edit</button>
                            <button class="btn btn-danger btn-sm delete-btn" data-id="${row.order_id}">Delete</button>
                            <button class="btn btn-info btn-sm view-btn" data-id="${row.order_id}">View</button>`;
                }
            }
        ]
    });

    $('#orders-table').on('click', '.edit-btn', function() {
        $('#editOrderModal').modal('show').removeAttr('inert');
    });

    $('#orders-table').on('click', '.view-btn', function() {
        $('#viewOrderItemsModal').modal('show').removeAttr('inert');
    });

    $('#add-order-btn').on('click', function() {
        $('#addOrderModal').modal('show').removeAttr('inert');
    });

    $('.close').on('click', function() {
        $('#addOrderModal').modal('hide').attr('inert', 'true');
        $('#editOrderModal').modal('hide').attr('inert', 'true');
        $('#viewOrderItemsModal').modal('hide').attr('inert', 'true');
    });

    $('#orders-table').on('click', '.view-btn', function () {
        const orderId = $(this).data('id');  

        $.ajax({
            url: `/laundry/back-end/items/fetch-items.php?orderId=${orderId}`,  
            type: 'GET',
            success: function (response) {
                const data = response.data;  
                
                let itemsHtml = `
                    <table class="table table-bordered">
                        <thead>
                            <tr>
                                <th>Item Description</th>
                                <th>Quantity</th>
                                <th>Weight</th>
                                <th>Price</th>
                            </tr>
                        </thead>
                        <tbody>
                `;
                
                // Loop through the items and create table rows
                data.forEach(function(item) {
                    itemsHtml += `
                        <tr>
                            <td>${item.item_desc}</td>
                            <td>${item.quantity}</td>
                            <td>${item.weight}</td>
                            <td>${item.price}</td>
                        </tr>
                    `;
                });

                itemsHtml += '</tbody></table>';

                // Display the items in a modal or somewhere on the page
                $('#viewOrderItemsModal .modal-body').html(itemsHtml);
                $('#viewOrderItemsModal').modal('show');  // Show the modal with the order items
            },
            error: function (xhr, status, error) {
                console.error('Error fetching order items:', error);
                alert('An error occurred while fetching the order items. Please try again.');
            }
        });
    });

////////////////////////////////////////////////////////////////////////////////////////////////
                /// Add order features ///
////////////////////////////////////////////////////////////////////////////////////////////////

    $('#submit-add-order').on('click', function (e) {
        e.preventDefault();

        const formData = {
            customer_id: $('select[name="order-customer-id"]').val(), 
            order_date: $('input[name="order-date"]').val(),    
            total_amount: 0,                                     
            status: $('select[name="order-status"]').val(),         
            items: [] 
        };

        //console.log("Form data before item processing:", formData);  // Debug: Initial form data

        // Collect laundry items and calculate total price
        $('#order-items-table tbody tr').each(function () {
            const itemDescription = $(this).find('.item-description').val();
            const itemQuantity = parseInt($(this).find('.item-quantity').val()) || 1;
            const itemWeight = parseFloat($(this).find('.item-weight').val()); 

            // Calculate total price for the item (weight * quantity)
            const pricePerKg = 3; 
            const itemTotalPrice = itemWeight * itemQuantity * pricePerKg;

            // Ensure all fields are valid before adding the item
            if (itemDescription && itemWeight && !isNaN(itemTotalPrice)) {
                formData.items.push({
                    description: itemDescription,
                    quantity: itemQuantity,
                    weight: itemWeight.toFixed(2), // Ensure weight is formatted to 2 decimals
                    total_price: itemTotalPrice.toFixed(2) 
                });

                // Add to the total amount for the order
                formData.total_amount += itemTotalPrice;

            } else {
                console.log("Invalid item, skipping:", itemDescription, itemWeight);  
            }
        });

        // Validate main order fields
        if (!formData.customer_id || !formData.order_date || !formData.status) {
            alert('Please fill in all required fields.');
            return;
        }

        // Validate that at least one item is added
        if (formData.items.length === 0) {
            alert('Please add at least one laundry item.');
            return;
        }

        //console.log("Final form data to be sent:", formData);  // Debug: Data ready to send

        $.ajax({
            url: '/laundry/back-end/orders/add-order.php',
            type: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(formData),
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
                        action: `Added a new order`
                    },
                    success: function(logResponse) {
                        console.log('Activity logged successfully.');
                    },
                    error: function(xhr, status, error) {
                        console.error('Error logging activity:', error);
                    }
                });

                window.location.href = 'orders.html'; // Redirect to orders page
            },
            error: function (xhr, status, error) {
                console.error('Error:', error);
                alert('An error occurred while adding the order. Please try again.');
            }
        });
    });

////////////////////////////////////////////////////////////////////////////////////////////////
                /// Edit order features ///
////////////////////////////////////////////////////////////////////////////////////////////////

    $('#orders-table').on('click', '.edit-btn', function() {
        orderId = $(this).data('id'); 

        $.ajax({
            url: `/laundry/back-end/orders/fetch-orders.php?id=${orderId}`,  
            type: 'GET',
            success: function (response) {
                $('#edit-order-customer-id').val(response.data[0].customer_id);  
                $('#edit-order-date').val(response.data[0].order_date);    
                $('#edit-order-total-amount').val(response.data[0].total_amount); 
                $('#edit-order-status').val(response.data[0].status);           

                $('#editOrderModal').modal('show');
            },
            error: function (xhr, status, error) {
                console.error('Error fetching order data:', error);
                alert('An error occurred. Please try again.');
            }
        });
    });

    $('#submit-edit-order').on('click', function(e) {
        e.preventDefault();

        if (!orderId) {
            alert('No order selected for editing.');
            return;
        }

        const formData = {
            order_id: orderId,
            customer_id: $('#edit-order-customer-id').val(), 
            order_date: $('#edit-order-date').val(),
            total_amount: $('#edit-order-total-amount').val(), 
            status: $('#edit-order-status').val()
        };

        console.log("Form Data Sent:", formData); 

        $.ajax({
            url: '/laundry/back-end/orders/edit-order.php',  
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
                        action: `Updated an order.`
                    },
                    success: function(logResponse) {
                        console.log('Activity logged successfully.');
                    },
                    error: function(xhr, status, error) {
                        console.error('Error logging activity:', error);
                    }
                });

                window.location.href = 'orders.html';  
            },
            error: function(xhr, status, error) {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            }
        });
    });

////////////////////////////////////////////////////////////////////////////////////////////////
                /// Delete order features ///
////////////////////////////////////////////////////////////////////////////////////////////////

    $('#orders-table').on('click', '.delete-btn[data-id]', function () {
        const orderId = $(this).data('id'); 
        
        if (confirm("Are you sure you want to delete this order?")) {
            $.ajax({
                url: '/laundry/back-end/orders/delete-order.php?id=' + orderId, 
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
                            action: `Deleted an order.`
                        },
                        success: function(logResponse) {
                            console.log('Activity logged successfully.');
                        },
                        error: function(xhr, status, error) {
                            console.error('Error logging activity:', error);
                        }
                    });

                    window.location.href = 'orders.html'; 
                },
                error: function (xhr, status, error) {
                    console.error('Error occurred:', xhr, status, error);
                    alert('Error occurred while deleting the order. Please try again.');
                }
            });
        }
    });

});
