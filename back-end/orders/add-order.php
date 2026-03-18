<?php
include('../db_connection.php'); 

// Retrieve the raw POST data (assuming it's JSON)
$data = json_decode(file_get_contents("php://input"), true);

// Extract data from the request
$customer_id = $data['customer_id'];
$order_date = $data['order_date'];
$status = $data['status'];
$total_amount = $data['total_amount'];
$items = $data['items'];

$order_query = "INSERT INTO orders (customer_id, order_date, status, total_amount) VALUES ('$customer_id', '$order_date', '$status', '$total_amount')";

$order_result = mysqli_query($conn, $order_query);

if ($order_result) {

    $order_id = mysqli_insert_id($conn);
    
    foreach ($items as $item) {
        $description = $item['description'];
        $quantity = $item['quantity'];
        $weight = $item['weight'];
        $total_price = $item['total_price'];

        $item_query = "INSERT INTO items (order_id, item_desc, quantity, weight, price) VALUES ('$order_id', '$description', '$quantity', '$weight', '$total_price')";
        
        $item_result = mysqli_query($conn, $item_query);

        // If any item insertion fails, return an error and exit
        if (!$item_result) {
            echo json_encode(["message" => "Failed to insert item: " . mysqli_error($conn)]);
            exit();
        }
    }

    echo json_encode(["message" => "Order added successfully!"]);
} else {
    echo json_encode(["message" => "Failed to insert order: " . mysqli_error($conn)]);
}

mysqli_close($conn);
?>
