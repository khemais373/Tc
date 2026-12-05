<?php
require_once __DIR__.'/atelier/storage.php';
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
$dir=tc_private().'/epreuves';
if(!is_dir($dir) && !@mkdir($dir,0700) && !is_dir($dir)){http_response_code(503);exit;}
if($_SERVER['REQUEST_METHOD']==='POST'){
    $f=$_FILES['epreuve']??[];
    if (($f['error']??1)!==UPLOAD_ERR_OK || $f['size']>500000 || !is_uploaded_file($f['tmp_name'])){http_response_code(422);exit;}
    $info=@getimagesize($f['tmp_name']);
    if(!$info || $info[2]!==IMAGETYPE_JPEG || max($info[0],$info[1])>1600){http_response_code(422);exit;}
    $lock=fopen($dir.'/lock','c');if(!$lock || !flock($lock,LOCK_EX)){http_response_code(503);exit;}
    $count=0;foreach(glob($dir.'/*.jpg') as $old){if(filemtime($old)<time()-14*86400)unlink($old);else $count++;}
    if($count>=2000){http_response_code(429);exit;}
    $key=bin2hex(random_bytes(20));
    if(!move_uploaded_file($f['tmp_name'],$dir.'/'.$key.'.jpg')){http_response_code(503);exit;}
    header('Content-Type: application/json');echo json_encode(['id'=>$key]);exit;
}
$key=$_GET['id']??'';
if(!is_string($key)||!preg_match('/^[0-9a-f]{40}$/D',$key)){http_response_code(404);exit;}
$file=$dir.'/'.$key.'.jpg';
if(!is_file($file)||filemtime($file)<time()-14*86400){http_response_code(410);exit('Cette épreuve a expiré.');}
header('Content-Type: image/jpeg');readfile($file);
