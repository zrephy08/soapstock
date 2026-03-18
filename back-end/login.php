<?php
include 'db_connection.php';

$response = array();

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = $_POST['username'];
    $password = $_POST['password'];

    // Query to find the user in the database
    $sql = "SELECT * FROM users WHERE username = '$username'";
    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        // Fetch user details
        $user = $result->fetch_assoc();

        // Verify the password
        if (password_verify($password, $user['password'])) {
            $response['status'] = 'success';
            $response['message'] = 'Login successful!';
            $response['data'] = array(
                'user_id' => $user['user_id'],  
                'username' => $user['username'], 
                'role' => $user['role'] 
            );
        } else {
            $response['status'] = 'error';
            $response['message'] = 'Incorrect password.';
        }
    } else {
        $response['status'] = 'error';
        $response['message'] = 'User not found.';
    }
} else {
    $response['status'] = 'error';
    $response['message'] = 'Invalid request.';
}

$conn->close();
echo json_encode($response);
?>
