<?php
include '../db_connection.php';

$response = array();

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    $inventory_id = trim($_POST['inventory_id']);
    $item_name = trim($_POST['item_name']);
    $item_type = trim($_POST['item_type']);
    $quantity = trim($_POST['quantity']);
    $status = trim($_POST['status']);

    $sql = "UPDATE inventory 
            SET item_name = '$item_name', 
                item_type = '$item_type', 
                quantity = '$quantity', 
                status = '$status' 
            WHERE inventory_id = '$inventory_id'";

    if (mysqli_query($conn, $sql)) {
        $response['success'] = true;
        $response['message'] = 'Inventory item updated successfully.';
        echo json_encode($response);
        http_response_code(200);
    } else {
        $response['message'] = 'Error updating inventory: ' . mysqli_error($conn);
        echo json_encode($response);
        http_response_code(500);
    }
}

mysqli_close($conn);
?>
