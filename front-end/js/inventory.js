$(document).ready(function() {
    let inventoryId = null; 

    $('#inventory-table').DataTable({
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
            "url": "/laundry/back-end/inventory/fetch-inventory.php",  
            "type": "GET",
            "dataSrc": "data", 
            "error": function(xhr, error, code) {
                console.error("DataTables error: ", error, xhr.responseText);
            }
        },
        "columns": [
            { "data": "inventory_id" },   
            { "data": "item_name" }, 
            { "data": "item_type" }, 
            { "data": "quantity" },
            { "data": "status" },
            { "data": "last_updated" },    
            {
                "data": null,
                "render": function(data, type, row) {
                     return `<button class="btn btn-primary btn-sm edit-btn" data-id="${row.inventory_id}" id="edit-item-btn">Edit</button>
                             <button class="btn btn-danger btn-sm delete-btn" data-id="${row.inventory_id}">Delete</button>`;
                }
            }
        ]
    });

    $('#inventory-table').on('click', '.edit-btn', function() {
        $('#editItemModal').modal('show').removeAttr('inert');
    });

    $('#add-item-btn').on('click', function() {
        $('#addItemModal').modal('show').removeAttr('inert');
    });

    // Close modals
    $('.close, .btn-secondary').on('click', function() {
        $('#addItemModal').modal('hide').attr('inert', 'true');
        $('#editItemModal').modal('hide').attr('inert', 'true');
    });

    $('#submit-add-item').on('click', function(e) {
        e.preventDefault();
    
        const formData = {
            item_name: $('input[name="item-name"]').val(), 
            item_type: $('select[name="item-type"]').val(),    
            quantity: $('input[name="item-quantity"]').val(),
            status: $('select[name="item-status"]').val()
        };

        console.log(formData);
    
        // Validate that required fields are filled
        if (!formData.item_name || !formData.item_type || !formData.quantity || !formData.status) {
            alert('Please fill in all required fields.');
            return;
        }
    
        $.ajax({
            url: '/laundry/back-end/inventory/add-inventory.php', 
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
                        action: `Added an inventory item: ${formData.item_name}`
                    },
                    success: function(logResponse) {
                        console.log('Activity logged successfully.');
                    },
                    error: function(xhr, status, error) {
                        console.error('Error logging activity:', error);
                    }
                });

                window.location.href = 'inventory.html'; 
            },
            error: function(xhr, status, error) {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            }
        });
    });

    $('#inventory-table').on('click', '.edit-btn', function() {
        inventoryId = $(this).data('id'); 

        $.ajax({
            url: `/laundry/back-end/inventory/fetch-inventory.php?id=${inventoryId}`,  
            type: 'GET',
            success: function(response) {
                $('#edit-item-name').val(response.data[0].item_name);
                $('#edit-item-type').val(response.data[0].item_type);
                $('#edit-item-quantity').val(response.data[0].quantity);
                $('#edit-item-status').val(response.data[0].status);

                $('#editInventoryModal').modal('show');
            },
            error: function(xhr, status, error) {
                console.error('Error fetching inventory data:', error);
                alert('An error occurred. Please try again.');
            }
        });
    });

    $('#submit-edit-item').on('click', function(e) {
        e.preventDefault();

        const formData = {
            inventory_id: inventoryId,
            item_name: $('#edit-item-name').val(),
            item_type: $('#edit-item-type').val(),
            quantity: $('#edit-item-quantity').val(),
            status: $('#edit-item-status').val(),
        };

        $.ajax({
            url: '/laundry/back-end/inventory/edit-inventory.php',  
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
                        action: `Updated an inventory item: ${formData.item_name}`
                    },
                    success: function(logResponse) {
                        console.log('Activity logged successfully.');
                    },
                    error: function(xhr, status, error) {
                        console.error('Error logging activity:', error);
                    }
                });

                window.location.href = 'inventory.html'; 
            },
            error: function(xhr, status, error) {
                console.error('Error:', error);
                alert('An error occurred. Please try again.');
            }
        });
    });

    $('#inventory-table').on('click', '.delete-btn[data-id]', function () {
        inventoryId = $(this).data('id');
        const table = $('#inventory-table').DataTable();

        const rowElement = $(this).closest('tr'); // Closest parent row
        const row = table.row(rowElement.hasClass('child') ? rowElement.prev() : rowElement);
    
        const rowData = row.data();

        const itemName = rowData.item_name;
        
        if (confirm("Are you sure you want to delete this item?")) {
            $.ajax({
                url: '/laundry/back-end/inventory/delete-inventory.php?id=' + inventoryId, 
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
                            action: `Deleted an inventory item: ${itemName}`
                        },
                        success: function(logResponse) {
                            console.log('Activity logged successfully.');
                        },
                        error: function(xhr, status, error) {
                            console.error('Error logging activity:', error);
                        }
                    });

                    window.location.href = 'inventory.html';
                },
                error: function (xhr, status, error) {
                    console.error('Error occurred:', xhr, status, error);
                    alert('Error occurred while deleting item. Please try again.');
                }
            });
        }
    });
    
});
