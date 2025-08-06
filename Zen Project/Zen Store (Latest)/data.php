<?php
$servername = "localhost";
$username = "root";
$password = "";
$database = "payment-zenstore"; // must match admin.php!

$conn = new mysqli($servername, $username, $password, $database);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Basic sanitization
function clean_input($data) {
    return htmlspecialchars(stripslashes(trim($data)));
}

$name = clean_input($_POST['name'] ?? '');
$phone = clean_input($_POST['phone'] ?? '');
$address = clean_input($_POST['address'] ?? '');
$card_number = clean_input($_POST['card_number'] ?? '');
$expiry_month = clean_input($_POST['expiry_month'] ?? '');
$expiry_year = clean_input($_POST['expiry_year'] ?? '');
$cvv = clean_input($_POST['cvv'] ?? '');

if ($name && $phone && $address && $card_number && $expiry_month && $expiry_year && $cvv) {
    $stmt = $conn->prepare("INSERT INTO payment (name, phone, address, card_number, expiry_month, expiry_year, cvv) VALUES (?, ?, ?, ?, ?, ?, ?)");

if ($stmt === false) {
    die("Prepare failed: " . $conn->error);
}

$stmt->bind_param("sssssss", $name, $phone, $address, $card_number, $expiry_month, $expiry_year, $cvv);

    if ($stmt->execute()) {
        echo "<script>alert('Checkout complete');</script>";
        echo "<script>setTimeout(function(){ window.location.href = 'index.html'; }, 1000);</script>";
    } else {
        echo "Error: " . $stmt->error;
    }

    $stmt->close();
} else {
    echo "<script>alert('Please fill in all fields.'); window.history.back();</script>";
}

$conn->close();
?>
