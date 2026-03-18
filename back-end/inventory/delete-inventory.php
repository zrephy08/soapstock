<?php
include '../db_connection.php';

$response = array();

if (isset($_GET['id'])) {
    $inventoryId = $_GET['id'];

    // Sanitize item input to prevent SQL injection
    $inventoryId = mysqli_real_escape_string($conn, $inventoryId);

    $sql = "DELETE FROM inventory WHERE inventory_id = '$inventoryId'";

    if (mysqli_query($conn, $sql)) {
        $response['success'] = true;
        $response['message'] = 'Inventory item deleted successfully.';
        echo json_encode($response);
        http_response_code(200);
    } else {
        $response['success'] = false;
        $response['message'] = 'Error deleting item: ' . mysqli_error($conn);
        echo json_encode($response);
        http_response_code(500); 
    }
} else {
    $response['success'] = false;
    $response['message'] = 'No item ID provided.';
    echo json_encode($response);
    http_response_code(400); 
}

mysqli_close($conn);
?>
