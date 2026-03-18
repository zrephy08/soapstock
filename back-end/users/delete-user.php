<?php
include '../db_connection.php';

$response = array();

if (isset($_GET['id'])) {
    $userId = $_GET['id'];

    $userId = mysqli_real_escape_string($conn, $userId);

    $sql = "DELETE FROM activity_log WHERE user_id = '$userId'";

    if (mysqli_query($conn, $sql)) {

        $sql1 = "DELETE FROM users WHERE user_id = '$userId'";

        if (mysqli_query($conn, $sql1)) {
            $response['success'] = true;
            $response['message'] = 'User deleted successfully.';
            echo json_encode($response);
            http_response_code(200);
        } else {
            $response['success'] = false;
            $response['message'] = 'Error deleting user: ' . mysqli_error($conn);
            echo json_encode($response);
            http_response_code(500);
        }
    } else {
        $response['success'] = false;
        $response['message'] = 'Error deleting logs: ' . mysqli_error($conn);
        echo json_encode($response);
        http_response_code(500);
    }
} else {
    $response['success'] = false;
    $response['message'] = 'No user ID provided.';
    echo json_encode($response);
    http_response_code(400);
}

mysqli_close($conn);
?>
