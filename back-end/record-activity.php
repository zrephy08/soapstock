<?php
include 'db_connection.php';

$response = array();

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $user_id = trim($_POST['user_id']);
    $action = trim($_POST['action']);

    $sql = "INSERT INTO activity_log (user_id, act) VALUES ('$user_id', '$action')";

    if (mysqli_query($conn, $sql)) {
        $response['success'] = true;
        $response['message'] = 'Activity logged successfully.';
    } else {
        $response['success'] = false;
        $response['message'] = 'Error logging activity: ' . mysqli_error($conn);
    }

    echo json_encode($response);
}

mysqli_close($conn);
?>
