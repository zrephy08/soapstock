$(document).ready(function () {
    $('#add-item-row').on('click', function (e) {
        e.preventDefault();
        const newRow = `
            <tr>
                <td>
                    <input type="text" class="form-control item-description" name="item-description[]" required>
                </td>
                <td>
                    <input type="number" class="form-control item-quantity" name="item-quantity[]" min="1" required>
                </td>
                <td>
                    <input type="number" class="form-control item-weight" name="item-weight[]" step="0.01" required>
                </td>
                <td>
                    <input type="text" class="form-control item-total-price" name="item-total-price[]" readonly>
                </td>
                <td>
                    <button type="button" class="btn btn-danger remove-item-row">Remove</button>
                </td>
            </tr>
        `;
        $('#order-items-table tbody').append(newRow);
    });

    // Remove item row
    $('#order-items-table').on('click', '.remove-item-row', function () {
        $(this).closest('tr').remove();
        calculateTotalAmount(); // Recalculate total after removing a row
    });

    // Calculate total price for a row
    $('#order-items-table').on('input', '.item-weight, .item-quantity', function () {
        const row = $(this).closest('tr');
        const weight = parseFloat(row.find('.item-weight').val()) || 0; // Default to 0 if not a valid number
        const quantity = parseInt(row.find('.item-quantity').val()) || 1; // Default to 1 if not a valid number
        
        const pricePerKg = 3; // Example price per kg, replace with dynamic price if needed
        
        const totalPrice = weight * quantity * pricePerKg; // Multiply weight, quantity, and price per kg
        row.find('.item-total-price').val(totalPrice.toFixed(2)); // Update the total price for the row
        calculateTotalAmount(); // Recalculate total order amount
    });

    // Calculate total order amount
    function calculateTotalAmount() {
        let totalAmount = 0;
        $('#order-items-table tbody .item-total-price').each(function () {
            totalAmount += parseFloat($(this).val()) || 0; // Default to 0 if not a valid number
        });
        $('#order-total-amount').val(totalAmount.toFixed(2));
    }
});
