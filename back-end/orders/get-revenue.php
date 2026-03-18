<?php
include '../db_connection.php';

$response = array();

date_default_timezone_set('Asia/Manila');
$today = date('Y-m-d');
$startOfWeek = date('Y-m-d', strtotime('monday this week'));
$startOfMonth = date('Y-m-01');

// SQL query to get the total revenue for today, this week, and this month
$query = "
    SELECT 
        SUM(CASE WHEN DATE(order_date) = '$today' THEN total_amount ELSE 0 END) AS total_today,
        SUM(CASE WHEN order_date >= '$startOfWeek' THEN total_amount ELSE 0 END) AS total_this_week,
        SUM(CASE WHEN order_date >= '$startOfMonth' THEN total_amount ELSE 0 END) AS total_this_month
    FROM orders
    WHERE status = 'completed'";  

$result = $conn->query($query);

if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();
    $response['total_today'] = $row['total_today'] ? $row['total_today'] : 0;
    $response['total_this_week'] = $row['total_this_week'] ? $row['total_this_week'] : 0;
    $response['total_this_month'] = $row['total_this_month'] ? $row['total_this_month'] : 0;
} else {
    $response['total_today'] = 0;
    $response['total_this_week'] = 0;
    $response['total_this_month'] = 0;
}

echo json_encode($response);

$conn->close();
?>
