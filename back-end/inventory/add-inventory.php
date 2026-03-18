<?php
include '../db_connection.php';

$response = array();

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    $item_name = trim($_POST['item_name']);
    $item_type = trim($_POST['item_type']);
    $quantity = trim($_POST['quantity']);
    $status = trim($_POST['status']);

    // Check if all fields are filled
    if (empty($item_name) || empty($item_type) || empty($quantity) || empty($status)) {
        $response['message'] = 'All fields are required.';
        echo json_encode($response);
        http_response_code(500);
        exit;
    }

    // Insert the new inventory item into the database
    $query = "INSERT INTO inventory (item_name, item_type, quantity, status) 
              VALUES ('$item_name', '$item_type', '$quantity', '$status')";
    
    if (mysqli_query($conn, $query)) {
        $response['success'] = true;
        $response['message'] = 'Inventory item added successfully.';
        echo json_encode($response);
        http_response_code(200);
    } else {
        $response['message'] = 'Error adding inventory item: ' . mysqli_error($conn);
        echo json_encode($response);
        http_response_code(500);
    }
}

mysqli_close($conn);
?>
