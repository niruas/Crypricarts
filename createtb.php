<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "myBDEdatabase";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);
// Check connection
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

// sql to create table
$sql = "CREATE TABLE MyBDEtable (
id INT(6) UNSIGNED AUTO_INCREMENT PRIMARY KEY,
fname VARCHAR(50) NOT NULL,
email VARCHAR(50) NOT NULL,
addrs VARCHAR(100),
edate VARCHAR(30),
services VARCHAR(100),
reg_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)";

if ($conn->query($sql) === TRUE) {
  echo "Table MyBDEtable created successfully";
} else {
  echo "Error creating table: " . $conn->error;
}

$conn->close();
?>