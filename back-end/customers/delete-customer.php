<?php
include '../db_connection.php';

$response = array();

// Check if an ID is provided
if (isset($_GET['id'])) {
    $customerId = $_GET['id'];

    $customerId = mysqli_real_escape_string($conn, $customerId);

    $sql = "DELETE FROM customers WHERE customer_id = '$customerId'";

    if (mysqli_query($conn, $sql)) {
        $response['success'] = true;
        $response['message'] = 'Customer deleted successfully.';
        echo json_encode($response);
        http_response_code(200);
    } else {
        if (mysqli_errno($conn) == 1451) {
            $response['success'] = false;
            $response['message'] = 'Cannot delete customer because it is linked to other records.';
            http_response_code(400);
        } else {
            $response['success'] = false;
            $response['message'] = 'Error deleting customer, please try again.';
            http_response_code(500); 
        }
        echo json_encode($response);
    }
} else {
    $response['success'] = false;
    $response['message'] = 'No customer ID provided.';
    echo json_encode($response);
    http_response_code(400);
}

mysqli_close($conn);
?>
