<?php
include '../db_connection.php';

$response = array();

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $user_id = trim($_POST['user_id']);
    $username = trim($_POST['username']);
    $fname = trim($_POST['fname']);
    $lname = trim($_POST['lname']);
    $email = trim($_POST['email']);
    $role = trim($_POST['role']);
    $password = trim($_POST['password']);

    $sql = "UPDATE users SET 
                username = '$username', 
                first_name = '$fname', 
                last_name = '$lname', 
                email = '$email', 
                role = '$role'";

    // Check if the password is not empty
    if (!empty($password)) {
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
        $sql .= ", password = '$hashedPassword'";
    }

    // Add the WHERE clause to target the specific user
    $sql .= " WHERE user_id = '$user_id'";

    if (mysqli_query($conn, $sql)) {
        $response['success'] = true;
        $response['message'] = 'User updated successfully.';
        echo json_encode($response);
        http_response_code(200);
    } else {
        $response['message'] = 'Error updating user: ' . mysqli_error($conn);
        echo json_encode($response);
        http_response_code(500);
    }
}

mysqli_close($conn);
?>
