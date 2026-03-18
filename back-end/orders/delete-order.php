<?php
include '../db_connection.php';

$response = array();

// Check if an ID is provided
if (isset($_GET['id'])) {
    $orderId = $_GET['id'];

    $orderId = mysqli_real_escape_string($conn, $orderId);

    $sql = "DELETE FROM items WHERE order_id = '$orderId'";

    if (mysqli_query($conn, $sql)) {

        $sql1 = "DELETE FROM orders WHERE order_id = '$orderId'";

        if (mysqli_query($conn, $sql1)) {
            http_response_code(200);
            $response['success'] = true;
            $response['message'] = 'Order deleted successfully.';
        } else {
            http_response_code(500);
            $response['success'] = false;
            $response['message'] = 'Error deleting order: ' . mysqli_error($conn);
        }
    } else {
        http_response_code(500);
        $response['success'] = false;
        $response['message'] = 'Error deleting order: ' . mysqli_error($conn);
    }
} else {
    // If no ID is provided, return an error message
    http_response_code(400);
    $response['success'] = false;
    $response['message'] = 'No order ID provided.';
}

echo json_encode($response);

mysqli_close($conn);
?>
