$(document).ready(function () {
    $.ajax({
        url: '/laundry/back-end/orders/get-revenue.php', 
        type: 'GET',
        success: function (response) {
            const data = JSON.parse(response);

            $('#total-today').text('$' + data.total_today);
            $('#total-this-week').text('$' + data.total_this_week);
            $('#total-this-month').text('$' + data.total_this_month);

        },
        error: function (xhr, status, error) {
            console.error('Error fetching revenue data:', error);
            alert('An error occurred while fetching the revenue data. Please try again.');
        }
    });
});
