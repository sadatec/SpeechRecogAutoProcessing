// メディアデバイスが使えるかどうかを判定
if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
  console.log("enumerateDevices() not supported.");
}
else {
    // audioデバイスの使用要求をブラウザに対して行う。こうしないと、device.labelが使えない。
    navigator.mediaDevices.getUserMedia({ audio: true });

    // カメラとマイクを一覧にする。

    navigator.mediaDevices.enumerateDevices()
    .then(function(devices) {
      devices.forEach(function(device) {
        console.log(device.kind + ": " + device.label +
                    " id = " + device.deviceId);
      });
    })
    .catch(function(err) {
      console.log(err.name + ": " + error.message);
    });
}

var voice;
voice = new Audio();
var soundfiles;
var currentIdx=0;
var filenamedisp;
var bFilesToPlay = true;
var bPlaying = false;
var btn_play = document.getElementById("btnPlay");
var file;
var refFile;
var refFiles;
var wordsFile;
var wordsFiles;
var dataUserScore=[["UserID","UnitName","Score"]];

var unitNameIdSeq;

var reftextArea = document.getElementById("reference");
var hypotextArea =  document.getElementById("hypothesis");
var wordtextArea = document.getElementById("words");
let checkPDFPrint = document.getElementById("checkPrintPDF");

function ShowRefTxt(file) {
    console.log(file.name);
    //FileReaderの作成
    const reader = new FileReader();
    //テキスト形式で読み込む
    reader.readAsText(file);

    //読込終了後の処理
    reader.onload = function () {
      //テキストエリアに表示する
      reftextArea.value = reader.result;
    }
}
function ShowWordTxt(file) {
    console.log(file.name);
    //FileReaderの作成
    const reader = new FileReader();
    //テキスト形式で読み込む
    reader.readAsText(file);

    //読込終了後の処理
    reader.onload = function () {
      //テキストエリアに表示する
      wordtextArea.value = reader.result;
    }
}
window.addEventListener("load", () => {
  const f = document.getElementById("file1");
  const ref = document.getElementById("refTxt");
  const words = document.getElementById("importantWords");
  
  ref.addEventListener("change",(evt) => {
    refFiles = evt.target.files;
    if (refFiles.length == 0) {
      return;
    }
    let Idx=0;
    do {
        refFile = refFiles[Idx];
        Idx+=1;
        if (refFile.type.match("audio.*")) {
           break;
        }
    } while(Idx<refFiles.length);

  });
  
  words.addEventListener("change",(evt) => {
    wordsFiles = evt.target.files;
    if (wordsFiles.length == 0) {
      return;
    }
    let Idxwords=0;
    do {
        wordsFile = wordsFiles[Idxwords];
        Idxwords+=1;
        if (wordsFile.type.match("audio.*")) {
           break;
        }
    } while(Idxwords<wordsFiles.length);
  });
  
  f.addEventListener("change", (evt) => {
    currentIdx=0;
    soundfiles = evt.target.files;
    if (soundfiles.length == 0) {
      return;
    }
    do {
        file = soundfiles[currentIdx];
        currentIdx+=1;
        if (file.type.match(".*webm")) {
           break;
        }
    } while(currentIdx<soundfiles.length);
    bFilesToPlay = true;
    const reader = new FileReader();
    reader.onload = () => {
      voice.pause();
      voice.src = reader.result;
      filenamedisp = document.getElementById("filename");
      filenamedisp.value = file.name;
      let userIDunitID = extractUserIDandUnitID(file.name);
      console.log(userIDunitID);
      idinputEle.val(userIDunitID[0]);
      nameinputEle.val(userIDunitID[1]);
      let ret = FindRefFile(extractUnitNameIdSeq(nameinputEle.val()));
      console.log(ret);
      ret = FindWordsFile(extractUnitNameIdSeq(nameinputEle.val()));
      console.log(ret);
      //voice.play();
    };
    reader.readAsDataURL(file);
  });
});

// 文字列を含むファイルを取得する関数
// 正解テキストの中から、引数の文字列を含むファイルを抽出する
function FindRefFile(str) {
    let ret = false;
    reftextArea.value = '';
    for (var file of refFiles) {
       if (file.name.indexOf(str)>=0) {
         ShowRefTxt(file);
         ret = true;
         break;
       }
    }
    return ret;
}

// 正解テキストの中から、引数の文字列を含むファイルを抽出する
function FindWordsFile(str) {
    let ret = false;
    wordtextArea.value = '';
    for (var file of wordsFiles) {
       if (file.name.indexOf(str)>=0) {
         ShowWordTxt(file);
         ret = true;
         break;
       }
    }
    return ret;
}

//音声ファイルのユニット部分から、ユニット名、ユニット番号、ユニット内番号を抽出する
// 02_med_pre02-2-5_RSS0 の pre 02 2 を抽出してテキストファイル名の一部を生成する
// 医学生用なので今は使っていない
function extractUnitNameIdSeq_med(str) {
    const haifun = '-';
    const uScore = '_';
    var index = str.indexOf(uScore);
    var unitnameFirst = str.indexOf(uScore, index + 1);
    var unitnameLast = str.indexOf(haifun, unitnameFirst+1);
    var unitIdx = str.indexOf(haifun, unitnameLast+1);
    var unitName;
    var unitNameOnly;
    var unitNumber;
    var unitSeq;
    if ((unitnameFirst>=0) && (unitnameLast>unitnameFirst) && (unitIdx>unitnameLast)) {
      unitName = str.substring(unitnameFirst+1, unitnameLast);
      unitNumber = parseInt(unitName.replace(/[^0-9]/g,''));
      unitNameOnly = unitName.replace(/[0-9]/g, '');
      var OffsetVal = parseInt(document.getElementById("txtsoundOffset").value) || 0;
      unitSeq = parseInt(str.substring(unitnameLast+1, unitIdx)) - OffsetVal;
    }
    else {
      unitNameOnly = 'invalid';
      unitNumber = 0;
      unitSeq=0;
    }
    unitNameIdSeq = unitNameOnly + String(unitNumber) + uScore + String(unitSeq);
    console.log(unitNameIdSeq);
    return unitNameIdSeq;
}

//音声ファイルのユニット部分から、ユニット名、ユニット番号、ユニット内番号を抽出する
// 1_PreTest1-1-5_RSS0 の 1_PreTest1 1 を抽出してテキストファイル名の一部を生成する
// 千葉大学の授業用
function extractUnitNameIdSeq(str) {
    const haifun = '-';
    var unitnameFirst = 0;
    var unitnameLast = str.indexOf(haifun, 0);
    var unitSeqLast = str.indexOf(haifun, unitnameLast+1);
    if ((unitnameFirst>=0) && (unitnameLast>unitnameFirst) && (unitSeqLast>unitnameLast)) {
      //unitName = str.substring(unitnameFirst, unitnameLast);
      var OffsetVal = parseInt(document.getElementById("txtsoundOffset").value) || 0;
      unitSeq = parseInt(str.substring(unitnameLast+1, unitSeqLast)) - OffsetVal;
    }
    else {
      unitName = 'invalid0';
      unitSeq=0;
    }
    unitNameIdSeq = str.substring(unitnameFirst, unitnameLast) + haifun + String(unitSeq);
    console.log(unitNameIdSeq);
    return unitNameIdSeq;
}
// 音声ファイル名からユーザIDを抜き出す
function extractUserIDandUnitID(str) {
    const uScore = '_';
    var index = str.indexOf(uScore);
    var uidFirst = str.indexOf(uScore, index + 1);
    var uidLast = str.indexOf(uScore, uidFirst+1);
    var userid;
    if ((uidFirst>=0) && (uidLast>uidFirst)) {
      userid = str.substring(uidFirst+1, uidLast);
    }
    else {
      userid = 'invalid';
    }
    
    var unitFirst = uidLast + 1;
    const dot = '.';
    var unitNameLast = str.indexOf(dot, unitFirst);
    var unitid = str.substring(unitFirst, unitNameLast);
    console.log(userid);
    console.log(unitid);
    return [userid, unitid];
}
        
async function gotoAfterRecognition() {
    console.log("2秒スリープ");
    await sleep(2000);
    console.log("END");
    speechRecogStop();
    // TODO TODO
    // ファイル名から、UserID、ユニットIDなどを抽出する。 file
    // 正解テキストファイル名の取得 refFile
    // 重要単語のファイル名を取得 wordsFile
    // FileReaderでファイルの内容を読み込む。
    // https://calcwer.premium-english.biz の送信ボタンをベースに、自動でスコア結果を保存するようにする。
    await sleep(1000);
    hypotextArea.value = textarea.textContent;
    var e='';
    wrr_retcode=-1;
    submitTextsData(e);
    while (wrr_retcode<0) {
      await sleep(100);
      continue;
    }
    if (wrr_retcode ==0) {
      console.log("calc succeeded");
      var current = [idinputEle.val(),nameinputEle.val(),String(wrr_score)];
      dataUserScore.push(current);
      if (checkPDFPrint.checked == true) {
        Print2PDF();
      }
    }
    else if (wrr_retcode==1) {
      // エラーで点数入らない
      console.log("text empty");
    }
    else {
      // エラーで点数入らない
      console.log("calculation failed");
    }
    selectNextFile();
}

function downloadCSV(data) {
    console.log(data);
    let csv_string  = ""; 
    for (let d of data) {
        csv_string += d.join(",");
        csv_string += '\r\n';
    }   

    //ファイル名の指定
    // 時刻
    let date = new Date();
    let ymdhms = date.getFullYear() + '/' + ('0' + (date.getMonth() + 1)).slice(-2) + '/' +('0' + date.getDate()).slice(-2) + ' ' +  ('0' + date.getHours()).slice(-2) + ':' + ('0' + date.getMinutes()).slice(-2) + ':' + ('0' + date.getSeconds()).slice(-2);

    let file_name   = "Scores_" + ymdhms + ".csv";

    //CSVのバイナリデータを作る
    let blob        = new Blob([csv_string], {type: "text/csv"});
    let uri         = URL.createObjectURL(blob);

    //リンクタグを作る
    let link        = document.createElement("a");
    link.download   = file_name;
    link.href       = uri;

    //作ったリンクタグをクリックさせる
    document.body.appendChild(link);
    link.click();

    //クリックしたら即リンクタグを消す
    document.body.removeChild(link);
    delete link;
}

const outputrepeat=5;
function selectNextFile() {
    bPlaying=false;
    if ((currentIdx%outputrepeat)==5) {
      downloadCSV(dataUserScore);
    }
    if (currentIdx<soundfiles.length) {
        do {
            file = soundfiles[currentIdx];
            currentIdx+=1;
            if (file.type.match(".*webm")) {
               break;
            }
        } while(currentIdx<soundfiles.length);
        const reader = new FileReader();
        reader.onload = () => {
          speechRecogStart();
          console.log("speechRecognition Started");
          voice.pause();
          voice.src = reader.result;
          filenamedisp = document.getElementById("filename");
          filenamedisp.value = file.name;
          let userIDunitID = extractUserIDandUnitID(file.name);
          console.log(userIDunitID);
          idinputEle.val(userIDunitID[0]);
          nameinputEle.val(userIDunitID[1]);
          let ret = FindRefFile(extractUnitNameIdSeq(nameinputEle.val()));
          let retwords = FindWordsFile(extractUnitNameIdSeq(nameinputEle.val()));
          if (ret==true) {
            voice.play();
            btn_play.textContent = "一時停止";
          }
        };
        reader.readAsDataURL(file);
    }
    else {
        filenamedisp = document.getElementById("filename");
        filenamedisp.value = "No more files";
        bFilesToPlay = false;
        // TODO 再生すべきファイルがないので、処理結果dataUserScoreをCSVに吐き出す
        downloadCSV(dataUserScore);
    }
}
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

voice.addEventListener("ended", function() {
    console.log(file.name + "play ended");
    btn_play.textContent = "再生";
    gotoAfterRecognition();
});

function play() {
  if (bFilesToPlay==true) {
      if (bPlaying==false) {
          speechRecogStart();
          voice.play();
          btn_play.textContent = "一時停止";
          bPlaying=true;
      }
      else {
          voice.pause();
          btn_play.textContent = "再生"
          bPlaying=false;
      }
  }
  else {
      bPlaying=false;
  }
}
