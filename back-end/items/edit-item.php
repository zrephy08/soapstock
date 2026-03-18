<?php
include '../db_connection.php';

$response = array();

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    $item_id = trim($_POST['item_id']);
    $item_desc = trim($_POST['item_desc']);
    $quantity = trim($_POST['quantity']);
    $weight = trim($_POST['weight']);
    $price = trim($_POST['price']);

    $sql = "UPDATE items 
            SET item_desc = '$item_desc', 
                quantity = '$quantity', 
                weight = '$weight',
                price = '$price'
            WHERE item_id = '$item_id'";

    if (mysqli_query($conn, $sql)) {
        $response['success'] = true;
        $response['message'] = 'Item updated successfully.';
        echo json_encode($response);
        http_response_code(200);
    } else {
        $response['message'] = 'Error updating item: ' . mysqli_error($conn);
        echo json_encode($response);
        http_response_code(500);
    }
}

mysqli_close($conn);
?>
