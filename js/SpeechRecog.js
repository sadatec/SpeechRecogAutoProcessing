  var ua = window.navigator.userAgent.toLowerCase();
  if((ua.indexOf("chrome") == -1) || (ua.indexOf("windows nt") == -1) || (ua.indexOf("edg")!=-1)) {
    console.log("not windows chrome");
    if (window.confirm('お使いのブラウザがWindowsのChromeではありません。\rChromeをダウンロードするならOKをクリックしてください。')) {
      window.open('https://www.google.com/chrome/', '_blank');
    }
  }
  else {
    console.log("You are using windows chrome");
  }
  SpeechRecognition = webkitSpeechRecognition || SpeechRecognition;
  const recognition = new SpeechRecognition();
  if (!'SpeechRecognition' in window) {
    alert('Web Speech API is not supported on this browser.');
  }

  recognition.interimResults = true;
  recognition.continuous = true;

  const btn = document.getElementById('button');
  const textarea = document.getElementById('textarea');
  const speeching = document.getElementById('speeching');
  const lang = document.getElementById('lang');
  const player = document.getElementById('audiocont');
  var recording = false;

  const sound = document.getElementById('sound');
  var mediaRecorder;

function speechRecogStop() {
    if (recording) {
      recording = false;
      recognition.stop();
    }
}
function speechRecogStart() {
    if(false==recording) {
      player.pause();
      player.src = '';
      recognition.lang = lang.value;
      recognition.start();
      recording = true;
      btn.textContent = "■Stop Recording";
      sound.href = "#";
      sound.textContent = "Recording...";
      sound.style = "text-decoration:none";
      textarea.textContent = '';
      navigator.mediaDevices.getUserMedia({ audio: true, video: false })
           .then(handleSuccess);
    }
}
  btn.addEventListener('click' , function() {
    if(recording) {
      recording = false;
      recognition.stop();
    }else{
      player.pause();
      player.src = '';
      recognition.lang = lang.value;
      recognition.start();
      recording = true;
      btn.textContent = "■Stop Recording";
      sound.href = "#";
      sound.textContent = "Recording...";
      sound.style = "text-decoration:none";
      textarea.textContent = '';
      navigator.mediaDevices.getUserMedia({ audio: true, video: false,})
           .then(handleSuccess);    }
  });

  recognition.onresult = function(e){
    speeching.textContent = '';
    if (typeof(e.results) == 'undefined') {
      return;
    }
    for (let i = e.resultIndex; i < e.results.length; i++){
      if(e.results[i].isFinal){
        textarea.textContent += e.results[i][0].transcript +"\n";
        textarea.focus();
        textarea.scrollTop = textarea.scrollHeight;
      } else {
        speeching.textContent += e.results[i][0].transcript;
//        scrollBy( 0, 50 );
      }
    }
  };
  

  recognition.onend = function(){
    if(recording){
      recognition.lang = lang.value;
      recognition.start();
    } else {
      btn.textContent = "●Start Recording";
      mediaRecorder.stop();
    }
  };

  var handleSuccess = function(stream) {
    console.log("input devices", stream)
    var recordedChunks = [];
    mediaRecorder = new MediaRecorder(stream);

    mediaRecorder.ondataavailable = function(e) {
      if (e.data.size > 0) {
        recordedChunks.push(e.data);
      }
    };

    mediaRecorder.onstop = function() {
      var d = new Date();
      var fn = ((((d.getFullYear()*100 + d.getMonth()+1)*100 + d.getDate())*100
                + d.getHours())*100 + d.getMinutes())*100 + d.getMinutes();
      sound.href = URL.createObjectURL(new Blob(recordedChunks));
      sound.textContent = "Download audio file";
      sound.style = "text-decoration:underline";
      sound.download = fn+".webm";
      player.src = sound.href;
    };

    mediaRecorder.start();
  };