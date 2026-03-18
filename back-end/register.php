<?php
include 'db_connection.php';

$response = array();

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = $_POST['username'];
    $fname = $_POST['fname'];
    $lname = $_POST['lname'];
    $email = $_POST['email'];
    $password = $_POST['password'];
    $conf_password = $_POST['confpassword'];

    // Check if password and confirm password match
    if ($password !== $conf_password) {
        $response['status'] = 'error';
        $response['message'] = 'Passwords do not match.';
        echo json_encode($response);
        exit; 
    }

    // Check if the username already exists
    $check_sql = "SELECT * FROM users WHERE username = '$username'";
    $result = $conn->query($check_sql);

    if ($result->num_rows > 0) {
        $response['status'] = 'error';
        $response['message'] = 'Username already exists. Please choose another one.';
        echo json_encode($response);
        exit; 
    }

    $hashed_password = password_hash($password, PASSWORD_DEFAULT);

    $sql = "INSERT INTO users (username, first_name, last_name ,email, password) 
                VALUES ('$username', '$fname', '$lname', '$email', '$hashed_password')";

    if ($conn->query($sql) === TRUE) {
        $response['status'] = 'success';
        $response['message'] = 'Registration successful! Wait for the activation of your account.';
    } else {
        $response['status'] = 'error';
        $response['message'] = 'Error: ' . $conn->error;
    }
}

$conn->close();
echo json_encode($response);
?>
