$(document).ready(function () {
    $.ajax({
        url: '/laundry/back-end/orders/fetch-orders.php', 
        type: 'GET',
        dataType: 'json',
        success: function (response) {
            var orderSelect = $('#order-id'); // Target the select element for adding a new item
            var editOrderSelect = $('#edit-order-id'); // Target the select element for editing an item

            // Clear existing options
            orderSelect.empty();
            editOrderSelect.empty();

            // Add a default "Select" option
            orderSelect.append('<option value="">Select Order</option>');
            editOrderSelect.append('<option value="">Select Order</option>');

            // Check if the response contains data and loop through it
            if (response.data && Array.isArray(response.data)) {
                response.data.forEach(function (order) {
                    // Populate the select options dynamically using order_id and description (or any other relevant field)
                    orderSelect.append('<option value="' + order.order_id + '">' + order.order_id + '</option>');
                    editOrderSelect.append('<option value="' + order.order_id + '">' + order.order_id + '</option>');
                });
            } else {
                console.error("Invalid response data format.");
            }
        },
        error: function (xhr, status, error) {
            console.error("Error fetching orders:", error);
        }
    });
});
