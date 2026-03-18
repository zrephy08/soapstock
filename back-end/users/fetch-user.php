<?php
header('Content-Type: application/json');

include '../db_connection.php';

$userId = isset($_GET['id']) ? (int)$_GET['id'] : null;

if ($userId) {
    $sql = "SELECT user_id, username,CONCAT(first_name, ' ', last_name) AS full_name, first_name, last_name, password, email, role 
            FROM users 
            WHERE user_id = $userId LIMIT 1";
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

    $sql = "SELECT user_id,  username, CONCAT(first_name, ' ', last_name) AS full_name, first_name, last_name, password, email, role
            FROM users";
    $result = $conn->query($sql);

    $data = array();

    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    // Count the total number of records
    $totalSql = "SELECT COUNT(*) as total FROM users";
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
