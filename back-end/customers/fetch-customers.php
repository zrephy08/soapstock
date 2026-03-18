<?php
header('Content-Type: application/json');

include '../db_connection.php';

$customerId = isset($_GET['id']) ? (int)$_GET['id'] : null;

if ($customerId) {

    $sql = "SELECT customer_id, name, address, phone_num FROM customers WHERE customer_id = $customerId LIMIT 1";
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
    $sql = "SELECT customer_id, name, address, phone_num FROM customers";
    $result = $conn->query($sql);

    $data = array();

    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    // Count the total number of records
    $totalSql = "SELECT COUNT(*) as total FROM customers";
    $totalResult = $conn->query($totalSql)->fetch_assoc();
    $totalRecords = $totalResult['total'];

    echo json_encode(array(
        'draw' => isset($_GET['draw']) ? $_GET['draw'] : 1,
        'recordsTotal' => $totalRecords,
        'data' => $data
    ));
}

$conn->close();
?>
