<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Impede o acesso direto via GET
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Método não permitido."]);
    exit;
}

// Obtém os dados do corpo da requisição
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Dados inválidos."]);
    exit;
}

// Sanitização básica
$name = strip_tags(trim($data["name"] ?? "Sem nome"));
$email = filter_var(trim($data["email"] ?? ""), FILTER_SANITIZE_EMAIL);
$subject = strip_tags(trim($data["subject"] ?? "Novo Contacto"));
$message = strip_tags(trim($data["message"] ?? "Sem mensagem"));

if (empty($email)) {
    http_response_code(400);
    echo json_encode(["status" => "error", "message" => "Email é obrigatório."]);
    exit;
}

// Configurações de envio
$to = "contacto@dralena.online";
$email_subject = "Dr. Alena - Novo Contacto: $subject";

$email_content = "Recebeu uma nova mensagem do formulário de contacto da Dr. Alena.\n\n";
$email_content .= "Detalhes do remetente:\n";
$email_content .= "----------------------------------\n";
$email_content .= "Nome: $name\n";
$email_content .= "Email: $email\n";
$email_content .= "Assunto: $subject\n";
$email_content .= "----------------------------------\n\n";
$email_content .= "Mensagem:\n$message\n\n";
$email_content .= "----------------------------------\n";
$email_content .= "Enviado em: " . date("d/m/Y H:i:s") . "\n";

// Headers para garantir entrega e formatação
$headers = "From: no-reply@dralena.online\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Envio do email
if (mail($to, $email_subject, $email_content, $headers)) {
    echo json_encode(["status" => "success", "message" => "Email enviado com sucesso."]);
} else {
    http_response_code(500);
    echo json_encode(["status" => "error", "message" => "Erro ao processar o envio via mail(). Verifique as configurações do servidor PHP."]);
}
?>
