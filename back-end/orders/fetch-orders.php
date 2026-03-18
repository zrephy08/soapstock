<?php
header('Content-Type: application/json');

include '../db_connection.php';

// Check if 'id' is passed in the query string to fetch a specific order
$orderId = isset($_GET['id']) ? (int)$_GET['id'] : null;

if ($orderId) {

    $sql = "SELECT o.order_id, o.customer_id, c.name, o.order_date, o.total_amount, o.status, o.deleted 
            FROM orders o
            JOIN customers c ON o.customer_id = c.customer_id
            WHERE o.order_id = $orderId LIMIT 1";

    $result = $conn->query($sql);

    $data = array();
    
    if ($row = $result->fetch_assoc()) {
        $data[] = $row; 
    }

    echo json_encode(array(
        'success' => !empty($data), 
        'data' => $data
    ));
} else {

    $sql = "SELECT o.order_id, o.customer_id, c.name, o.order_date, o.total_amount, o.status
            FROM orders o
            JOIN customers c ON o.customer_id = c.customer_id";
    $result = $conn->query($sql);

    $data = array();

    while ($row = $result->fetch_assoc()) {
        // For each order, calculate the total amount based on the items
        $orderId = $row['order_id'];

        // Query to sum the total price of items in the order
        $itemsSql = "SELECT SUM(i.price) as total_items_amount
                    FROM items i
                    WHERE i.order_id = $orderId";
        $itemsResult = $conn->query($itemsSql);
        $itemsRow = $itemsResult->fetch_assoc();

        // If items exist, update the total amount for the order
        if ($itemsRow && isset($itemsRow['total_items_amount'])) {
            $newTotalAmount = $itemsRow['total_items_amount'];

            // Update the total amount in the orders table
            $updateSql = "UPDATE orders SET total_amount = $newTotalAmount WHERE order_id = $orderId";
            $conn->query($updateSql);

            // Update the total amount in the response data
            $row['total_amount'] = $newTotalAmount;
        }

        $data[] = $row;
    }

    $totalSql = "SELECT COUNT(*) as total FROM orders";
    $totalResult = $conn->query($totalSql)->fetch_assoc();
    $totalRecords = $totalResult['total'];

    echo json_encode(array(
        'draw' => isset($_GET['draw']) ? $_GET['draw'] : 1,
        'recordsTotal' => $totalRecords,
        'data' => $data
    ));
}

$conn->close();
?>
