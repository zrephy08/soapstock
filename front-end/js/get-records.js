$(document).ready(function () {
    $.ajax({
        url: '/laundry/back-end/orders/fetch-orders.php', 
        type: 'GET',
        success: function (response) {
            $('#total-orders').text(response.recordsTotal);
        },
        error: function (xhr, status, error) {
            console.error('Error fetching revenue data:', error);
            alert('An error occurred while fetching the revenue data. Please try again.');
        }
    });

    $.ajax({
        url: '/laundry/back-end/customers/fetch-customers.php',
        type: 'GET',
        success: function (response) {
            $('#total-customers').text(response.recordsTotal);
        },
        error: function (xhr, status, error) {
            console.error('Error fetching revenue data:', error);
            alert('An error occurred while fetching the revenue data. Please try again.');
        }
    });

    $.ajax({
        url: '/laundry/back-end/items/fetch-items.php', 
        type: 'GET',
        success: function (response) {
            $('#total-items').text(response.recordsTotal);
        },
        error: function (xhr, status, error) {
            console.error('Error fetching revenue data:', error);
            alert('An error occurred while fetching the revenue data. Please try again.');
        }
    });
});
