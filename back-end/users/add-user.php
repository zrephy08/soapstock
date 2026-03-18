<?php
include '../db_connection.php';

$response = array();

if ($_SERVER['REQUEST_METHOD'] == 'POST') {

    $username = trim($_POST['username']);
    $fname = trim($_POST['fname']);
    $lname = trim($_POST['lname']);
    $email = trim($_POST['email']);
    $role = trim($_POST['role']);
    $password = trim($_POST['password']);
    
    // Validation checks (you can expand this as needed)
    if (empty($username) || empty($fname) || empty($lname) || empty($email) || empty($password) || empty($role)) {
        $response['message'] = 'All fields are required.';
        echo json_encode($response);
        http_response_code(500);
        exit;
    }

    // Check if user already exists by email or username
    $query = "SELECT * FROM users WHERE email = '$email' OR username = '$username'";
    $result = mysqli_query($conn, $query);
    
    if (mysqli_num_rows($result) > 0) {
        $response['message'] = 'User with this email or username already exists.';
        echo json_encode($response);
        exit;
    }

    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

    $query = "INSERT INTO users (username, first_name, last_name ,email, role, password) 
                VALUES ('$username', '$fname', '$lname', '$email', '$role', '$hashedPassword')";
    
    if (mysqli_query($conn, $query)) {
        $response['success'] = true;
        $response['message'] = 'User added successfully.';
        echo json_encode($response);
        http_response_code(200);
    } else {
        $response['message'] = 'Error adding user: ' . mysqli_error($conn);
        echo json_encode($response);
        http_response_code(500);
    }
}

mysqli_close($conn); 
?>
