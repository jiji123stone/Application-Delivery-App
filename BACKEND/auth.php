<?php
header("Access-Control-Allow-Origin: http://localhost:5173"); 
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Connexion DB
$mysqli = new mysqli("localhost", "root", "", "myapp");
if ($mysqli->connect_error) {
    die(json_encode(["error" => "Erreur DB: " . $mysqli->connect_error]));
}

// Récupérer la requête JSON envoyée par React
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["error" => "Données invalides"]);
    exit;
}

$action = $data["action"]; // "signup" ou "login"
$email = $data["email"];
$password = $data["password"];

if ($action === "signup") {
    $name = $data["name"];
    $hashed = password_hash($password, PASSWORD_DEFAULT);

    $stmt = $mysqli->prepare("INSERT INTO users (name,email,password) VALUES (?,?,?)");
    $stmt->bind_param("sss", $name, $email, $hashed);

    if ($stmt->execute()) {
        echo json_encode(["success" => true, "message" => "Compte créé"]);
    } else {
        echo json_encode(["success" => false, "message" => "Email déjà utilisé"]);
    }
    $stmt->close();
}

if ($action === "login") {
    $stmt = $mysqli->prepare("SELECT id,name,password FROM users WHERE email=?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result()->fetch_assoc();

    if ($result && password_verify($password, $result["password"])) {
        echo json_encode([
            "success" => true,
            "message" => "Connexion réussie",
            "user" => ["id" => $result["id"], "name" => $result["name"], "email" => $email]
        ]);
    } else {
        echo json_encode(["success" => false, "message" => "Email ou mot de passe invalide"]);
    }
    $stmt->close();
}
?>
