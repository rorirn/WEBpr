
<?php
$host = "localhost";
$user = "root";
$pass = "";
$dbname = "pet_adoption";

$conn = mysqli_connect($host, $user, $pass);
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

$createDbSql = "CREATE DATABASE IF NOT EXISTS `$dbname` CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci";
if (!mysqli_query($conn, $createDbSql)) {
    die("Database creation failed: " . mysqli_error($conn));
}
mysqli_select_db($conn, $dbname);

$createTableSql = "CREATE TABLE IF NOT EXISTS `adoption_requests` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `fullname` VARCHAR(100) NOT NULL,
    `phone` VARCHAR(30) NOT NULL,
    `petname` VARCHAR(100) NOT NULL,
    `experience` VARCHAR(50) NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";
if (!mysqli_query($conn, $createTableSql)) {
    die("Table creation failed: " . mysqli_error($conn));
}
?>