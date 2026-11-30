<?php
// Connect to the database
include "db.php";

// Store the confirmation message
$message = "";

// Check if the form was submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // Get the values entered by the user
    $fullname = $_POST["fullname"];
    $phone = $_POST["phone"];
    $petname = $_POST["petname"];
    $experience = $_POST["experience"];

    // SQL query to insert the adoption request
    $sql = "INSERT INTO adoption_requests
    (fullname, phone, petname, experience)
    VALUES (?, ?, ?, ?)";

    // Prepare the SQL statement
    $stmt = mysqli_prepare($conn, $sql);

    // Bind the form values to the SQL statement
    mysqli_stmt_bind_param($stmt, "ssss",
        $fullname, $phone, $petname, $experience);

    // Execute the query and display a message
    if (mysqli_stmt_execute($stmt)) {
        $message = "Thank you, $fullname! Your request to adopt $petname has been received.";
    } else {
        $message = "Error submitting request.";
    }

    // Close the prepared statement
    mysqli_stmt_close($stmt);
}

// Retrieve adoption requests from the database
$requests = mysqli_query($conn, "SELECT id, petname, experience FROM adoption_requests ORDER BY id DESC");

?>

<!DOCTYPE html>
<html>
<head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pet Adoption</title>
    <link rel="stylesheet" href="style copy.css">
    <link rel="stylesheet" href="caring-style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:opsz,wght@9..144,600;9..144,700&display=swap" rel="stylesheet">
</head>
<body>

<!-- Navigation Bar -->
<header class="navbar">
   <a class="small-logo" href="index.html">
    <img src="images/adopet-logo.png" alt="Adopet">
   </a>
   <!--<div class="logo">
    <a href="index.html" class="home-link" aria-label="Home">
        <img src="house-logo copy.png" alt="Home">
    </a>-->
    </div>
    <div class="nav-links">
        <a href="index.html">Home</a>
        <a href="pets.html">Pets</a>
        <a href="caring.html">Caring</a>  
        <a href="adopt.php" class="active">Request</a>
    </div>
</header>
<!-- Adoption request form -->
<section class="form-section">
    <div class="form-box">
            <h1>Pet Adoption Request</h1>
            <?php if(!empty($message)){?>
             <p class="success-msg"><?php echo $message; ?></p>
             <?php } ?>
<form method="POST">
    

    <label>Full Name:</label>
    <input type="text" name="fullname" required>
    <br><br>

    <label>Phone Number:</label>
    <input type="text" name="phone" required>
    <br><br>

    <label>Pet Name:</label>
    <input type="text" name="petname" required>
    <br><br>

    <label>Previous Experience:</label>
    <select name="experience">
        <option>Yes</option>
        <option>No</option>
    </select>
    <br><br>

    <button type="submit">Submit Request</button>

</form>
</div>
</section>
<!-- Display submitted adoption requests -->
<?php if($requests && mysqli_num_rows($requests) > 0){ ?>
<h2>Submitted Requests</h2>

<table>
    <tr>
        <th>ID</th>
        <th>Pet Name</th>
        <th>Experience</th>
    </tr>

    <?php while ($row = mysqli_fetch_assoc($requests)) { ?>
    <tr>
        <td><?php echo $row['id']; ?></td>
        <td><?php echo htmlspecialchars($row['petname']); ?></td>
        <td><?php echo htmlspecialchars($row['experience']); ?></td>
    </tr>
    <?php } ?>

</table>
<?php } ?>
<footer class="footer">
        <p>Another chance for little lives</p>
        <small>© 2026 Adopet. Student project.</small>
    </footer>
</body>
</html>