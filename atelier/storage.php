<?php
function tc_private() {
    $doc = realpath($_SERVER['DOCUMENT_ROOT'] ?: __DIR__.'/..');
    $dir = getenv('TC_PRIVATE_DIR') ?: dirname($doc).'/.technic-compo';
    if (!is_dir($dir) && !@mkdir($dir,0700,true) && !is_dir($dir)) throw new RuntimeException('Stockage atelier indisponible');
    $dir = realpath($dir);
    if ($dir === $doc || strpos($dir.'/', $doc.'/') === 0) throw new RuntimeException('Stockage public interdit');
    return $dir;
}
function tc_write($path,$bytes) {
    $tmp=tempnam(dirname($path),'.part-');
    if (!$tmp || file_put_contents($tmp,$bytes)!==strlen($bytes) || !rename($tmp,$path)) throw new RuntimeException('Écriture incomplète');
}
function tc_receipt($key) {
    if (!is_string($key) || !preg_match('/^[a-f0-9]{48}$/D',$key)) json_sortie(['ok'=>false],422);
    $dir=tc_private().'/'.hash('sha256',$key);
    if (!is_dir($dir) && !@mkdir($dir,0700) && !is_dir($dir)) throw new RuntimeException('Réservation impossible');
    $lock=fopen($dir.'/lock','c');
    if (!$lock || !flock($lock,LOCK_EX)) throw new RuntimeException('Verrou indisponible');
    $ref=$dir.'/reference';
    if (!is_file($ref)) tc_write($ref,'WEB-'.date('Y').'-'.strtoupper(bin2hex(random_bytes(8))));
    return [$dir,trim(file_get_contents($ref)),$lock];
}
