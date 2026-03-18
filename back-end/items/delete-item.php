<?php
include '../db_connection.php';

$response = array();

if (isset($_GET['id'])) {
    $itemId = $_GET['id'];

    $itemId = mysqli_real_escape_string($conn, $itemId);

    $sql = "DELETE FROM items WHERE item_id = '$itemId'";

    if (mysqli_query($conn, $sql)) {
        $response['success'] = true;
        $response['message'] = 'Item deleted successfully.';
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
