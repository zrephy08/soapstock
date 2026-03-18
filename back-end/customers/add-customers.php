<?php
include '../db_connection.php';

$response = array();

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    $name = trim($_POST['name']);
    $address = trim($_POST['address']);
    $phone = trim($_POST['phone_num']);
    
    if (empty($name) || empty($address) || empty($phone)) {
        $response['message'] = 'All fields are required.';
        echo json_encode($response);
        http_response_code(500);
        exit;
    }

    // Insert the new customer into the database
    $query = "INSERT INTO customers (name, address, phone_num) 
              VALUES ('$name', '$address', '$phone')";
    
    if (mysqli_query($conn, $query)) {
        $response['success'] = true;
        $response['message'] = 'Customer added successfully.';
        echo json_encode($response);
        http_response_code(200);
    } else {
        $response['message'] = 'Error adding customer: ' . mysqli_error($conn);
        echo json_encode($response);
        http_response_code(500);
    }
}

mysqli_close($conn);
?>
