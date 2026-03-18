<?php
include '../db_connection.php';

$response = array();

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    $order_id = trim($_POST['order_id']);
    $customer_id = trim($_POST['customer_id']);
    $order_date = trim($_POST['order_date']);
    $total_amount = $_POST['total_amount'];
    $status = trim($_POST['status']);

    if (empty($total_amount)) {
        
    } else {
        $total_amount = trim($_POST['total_amount']);
    }

    $sql = "UPDATE orders 
            SET customer_id = '$customer_id', 
                order_date = '$order_date', 
                total_amount = '$total_amount', 
                status = '$status' 
            WHERE order_id = '$order_id'";

    if (mysqli_query($conn, $sql)) {
        $response['success'] = true;
        $response['message'] = 'Order updated successfully.';
        echo json_encode($response);
        http_response_code(200);
    } else {
        $response['message'] = 'Error updating order: ' . mysqli_error($conn);
        echo json_encode($response);
        http_response_code(500);
    }
}

mysqli_close($conn);
?>
