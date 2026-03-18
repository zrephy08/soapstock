<?php
header('Content-Type: application/json');

include '../db_connection.php';

$itemId = isset($_GET['id']) ? (int)$_GET['id'] : null;
$orderId = isset($_GET['orderId']) ? (int)$_GET['orderId'] : null;

// If an item ID is provided, fetch that item's details
if ($itemId) {
    $sql = "SELECT * FROM items WHERE item_id = $itemId";
    $result = $conn->query($sql);
    
    $data = array();
    
    if ($row = $result->fetch_assoc()) {
        $data[] = $row; 
    }

    echo json_encode(array(
        'success' => !empty($data), 
        'data' => $data
    ));
} elseif ($orderId){
    // SQL query to fetch the specific item by ID
    $sql = "SELECT * FROM items WHERE order_id = $orderId";
    $result = $conn->query($sql);
    
    $data = array();
    
    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    echo json_encode(array(
        'success' => !empty($data), 
        'data' => $data
    ));
}else {
    $sql = "SELECT * FROM items";
    $result = $conn->query($sql);

    $data = array();

    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    // Count the total number of records
    $totalSql = "SELECT COUNT(*) as total FROM items";
    $totalResult = $conn->query($totalSql)->fetch_assoc();
    $totalRecords = $totalResult['total'];

    echo json_encode(array(
        'draw' => isset($_GET['draw']) ? $_GET['draw'] : 1,
        'recordsTotal' => $totalRecords,
        'recordsFiltered' => $totalRecords,
        'data' => $data
    ));
}

$conn->close();
?>
