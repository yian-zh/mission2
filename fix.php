<?php
$iniPath = 'C:\\xampp\\php\\php.ini';
$content = file_get_contents($iniPath);
// remove null bytes
$content = str_replace("\x00", '', $content);
// remove any duplicate extension=mongodb
$content = preg_replace('/extension=mongodb\s*/i', '', $content);
$content = trim($content) . "\n\nextension=mongodb\n";
file_put_contents($iniPath, $content);
echo "Fixed php.ini";
