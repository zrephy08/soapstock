$(document).ready(function () {
    // Fetch customers from the API endpoint
    $.ajax({
        url: '/laundry/back-end/customers/fetch-customers.php',
        type: 'GET',
        dataType: 'json',
        success: function (response) {
            var customerSelect = $('#order-customer-id'); // Target the select element
            var editCustomerSelect = $('#edit-order-customer-id'); 

            // Clear existing options
            customerSelect.empty();
            editCustomerSelect.empty();

            customerSelect.append('<option value="">Select Customer</option>');
            editCustomerSelect.append('<option value="">Select Customer</option>');

            // Check if the response contains data and loop through it
            if (response.data && Array.isArray(response.data)) {
                response.data.forEach(function (customer) {
                    customerSelect.append('<option value="' + customer.customer_id + '">' + customer.name + '</option>');
                    editCustomerSelect.append('<option value="' + customer.customer_id + '">' + customer.name + '</option>');
                });
            } else {
                console.error("Invalid response data format.");
            }


        },
        error: function (xhr, status, error) {
            console.error("Error fetching customers:", error);
        }
    });
});
