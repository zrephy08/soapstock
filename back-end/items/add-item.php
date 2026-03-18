<?php
include '../db_connection.php';

$response = array();

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $order_id = trim($_POST['order_id']);
    $item_desc = trim($_POST['item_desc']);
    $quantity = trim($_POST['quantity']);
    $weight = trim($_POST['weight']);
    $price = trim($_POST['price']);
    
    // Validation checks (you can expand this as needed)
    if (empty($order_id) || empty($item_desc) || empty($quantity) || empty($weight) || empty($price)) {
        $response['message'] = 'All fields are required.';
        echo json_encode($response);
        http_response_code(500);
        exit;
    }

    $query = "INSERT INTO items (order_id, item_desc, quantity, weight, price) 
              VALUES ('$order_id', '$item_desc', '$quantity', '$weight', '$price')";
    
    if (mysqli_query($conn, $query)) {
        $response['success'] = true;
        $response['message'] = 'Item added successfully.';
        echo json_encode($response);
        http_response_code(200);
    } else {
        $response['message'] = 'Error adding item: ' . mysqli_error($conn);
        echo json_encode($response);
        http_response_code(500);
    }
}

mysqli_close($conn);
?>
