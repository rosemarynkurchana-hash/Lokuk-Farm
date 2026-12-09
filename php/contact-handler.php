<?php
/**
 * Lokuk Farm — Contact / Order form handler
 * Works on standard shared hosting (PHP mail()).
 *
 * NOTE: many shared hosts require the "From" address to match the
 * hosting domain or an SPF/DKIM-verified address, otherwise mail()
 * may fail or land in spam. If that happens, switch to PHPMailer +
 * your host's SMTP credentials (see README.md for instructions).
 */

header('Content-Type: application/json');

// Only accept POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit;
}

// ---- Honeypot spam check ----
if (!empty($_POST['website'])) {
    // Silently pretend success so bots don't learn the field is checked
    echo json_encode(['success' => true]);
    exit;
}

// ---- Collect + sanitize input ----
function clean($value) {
    return htmlspecialchars(trim($value ?? ''), ENT_QUOTES, 'UTF-8');
}

$name    = clean($_POST['name'] ?? '');
$phone   = clean($_POST['phone'] ?? '');
$email   = clean($_POST['email'] ?? '');
$product = clean($_POST['product'] ?? '');
$message = clean($_POST['message'] ?? '');

// ---- Basic validation ----
$errors = [];
if ($name === '') $errors[] = 'Name is required.';
if ($phone === '') $errors[] = 'Phone number is required.';
if ($message === '') $errors[] = 'Message is required.';
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Email address is invalid.';

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit;
}

// ---- Build email ----
$to      = 'athulon5@gmail.com';
$subject = 'New enquiry from Lokuk Farm website';

$body  = "You have a new enquiry from the website:\n\n";
$body .= "Name: {$name}\n";
$body .= "Phone: {$phone}\n";
$body .= "Email: " . ($email !== '' ? $email : 'Not provided') . "\n";
$body .= "Interested in: " . ($product !== '' ? $product : 'Not specified') . "\n";
$body .= "Message:\n{$message}\n";

$headers   = [];
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
// Use a domain-matching From address on your live host (see README.md)
$headers[] = 'From: Lokuk Farm Website <no-reply@lokukfarm.com>';
if ($email !== '') {
    $headers[] = "Reply-To: {$email}";
}

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode(['success' => true]);
} else {
    // mail() is disabled on many local/dev environments — the front-end
    // JS will automatically fall back to opening WhatsApp for the user.
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Could not send email from this server.']);
}
