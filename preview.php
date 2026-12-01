<?php
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if ($path !== '/' && is_file(__DIR__ . '/public' . $path)) {
    return false;
}
if ($path !== '/') { http_response_code(404); echo 'Tidak ditemukan'; return; }
require __DIR__ . '/resources/views/school-profile.blade.php';
