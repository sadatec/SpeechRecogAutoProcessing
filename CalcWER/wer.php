<?php
//クライアントから送信される複数のキーワードを配列に変換する
function words2array($str)
{
	$array = preg_split('/(,| |\n|\r|\r\n)/', $str); // コンマ、スペース、改行を区切り文字として文字列を分割。
	$array = array_map('trim', $array); // 各行にtrim()をかける
	$array = array_filter($array, 'strlen'); // 文字数が0の行を取り除く
	$array = array_values($array); // これはキーを連番に振りなおしてる
	return $array;
}

// WER.pyの出力のListから連想配列に変換する
function list2array($list)
{
	$str = str_replace(array('[' , ']',' ' , '\''), '', $list);
	$array = explode(",", $str);
	return $array;
}


$ref_file = uniqid(rand())."ref.txt";
$hyp_file = uniqid(rand())."hyp.txt";
file_put_contents($ref_file, $_POST['ref']);
file_put_contents($hyp_file, $_POST['hyp']);
//$command="/usr/local/bin/python3 WER/wer.py ".$ref_file." ".$hyp_file;
$command="python3 WER/wer.py ".$ref_file." ".$hyp_file;
exec($command, $output);
$wordarray = words2array($_POST['words']);

$wordresults=array();
$lowerhyp = strtolower($_POST['hyp']);
$lowerwords = array_map('strtolower', $wordarray);
for ($i=0;$i<count($wordarray);$i++) {
	if (strpos($lowerhyp, $lowerwords[$i]) !== false) {
		array_push($wordresults, "○");
	}
	else {
		array_push($wordresults, "×");
	}
}

$outputarray = array_map('list2array', $output);

$list = array("command"=> $command , "wrr" => $outputarray[3], "result" => $outputarray[0], "refwords" => $outputarray[1],
	"hypwords" => $outputarray[2],  "keywords" => $wordarray, "keywordresults" => $wordresults);

header("Content-type: application/json; charset=utf-8; Access-Control-Allow-Origin: https://calcwer.premium-english.biz");
echo json_encode($list);
unlink($ref_file);
unlink($hyp_file);
?>