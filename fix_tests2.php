<?php
$files = new RecursiveIteratorIterator(new RecursiveDirectoryIterator('tests'));
foreach ($files as $file) {
    if ($file->isFile() && $file->getExtension() === 'php') {
        $content = file_get_contents($file->getRealPath());
        $content = str_replace('DatabaseTruncation', 'DatabaseMigrations', $content);
        file_put_contents($file->getRealPath(), $content);
    }
}
echo "Replaced DatabaseTruncation with DatabaseMigrations\n";
