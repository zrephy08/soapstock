<?php
include '../db_connection.php';

$response = array();

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    $customer_id = trim($_POST['customer_id']);
    $name = trim($_POST['name']);
    $phone_num = trim($_POST['phone_num']);
    $address = trim($_POST['address']);

    $sql = "UPDATE customers 
            SET name = '$name', 
                phone_num = '$phone_num', 
                address = '$address' 
            WHERE customer_id = '$customer_id'";

    if (mysqli_query($conn, $sql)) {
        $response['success'] = true;
        $response['message'] = 'Customer updated successfully.';
        echo json_encode($response);
        http_response_code(200);
    } else {
        $response['message'] = 'Error updating customer: ' . mysqli_error($conn);
        echo json_encode($response);
        http_response_code(500);
    }
}

mysqli_close($conn);
?>
