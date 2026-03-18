<?php
header('Content-Type: application/json');

include 'db_connection.php';

$logID = isset($_GET['id']) ? (int)$_GET['id'] : null;

if ($logID) {

    $sql = "SELECT * FROM activity_log WHERE log_id = $logID LIMIT 1";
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
    $sql = "SELECT * FROM activity_log";
    $result = $conn->query($sql);

    $data = array();

    while ($row = $result->fetch_assoc()) {
        $data[] = $row;
    }

    // Count the total number of records
    $totalSql = "SELECT COUNT(*) as total FROM activity_log";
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
