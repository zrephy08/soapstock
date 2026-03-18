<?php
header('Content-Type: application/json');

include '../db_connection.php';

$itemId = isset($_GET['id']) ? (int)$_GET['id'] : null;

if ($itemId) {
    $sql = "SELECT * FROM inventory WHERE inventory_id  = $itemId LIMIT 1";
    $result = $conn->query($sql);
    
    $data = array();
    
    if ($row = $result->fetch_assoc()) {
        $data[] = $row; 
    }

    echo json_encode(array(
        'success' => !empty($data), 
        'data' => $data
    ));
} else {

    $sql = "SELECT * FROM inventory";
    $result = $conn->query($sql);

    $data = array();

    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    $totalSql = "SELECT COUNT(*) as total FROM inventory";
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
