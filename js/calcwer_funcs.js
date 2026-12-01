//$(function() {
  // 関数定義
  // 文字列にスペースをつけて1文字追加する
  function addOneWord(word)
  {
    return " " + word;
  }
  
  // 正解テキストと認識テキストの差異を表示するテキストを作成する
  function buildWrongCorrect(results, refwords, hypwords)
  {
      var outputtxt ="";
      var refidx=0, hypidx=0;
      var refbufferedtxt = "";
      var hypbufferedtxt = "";
      for (var i=0;i<results.length;i++) {
        if (results[i]=='d') {
          if (refbufferedtxt.length>0) {
            refbufferedtxt += addOneWord(refwords[refidx]);
          }
          else {
            refbufferedtxt = refwords[refidx];
          }
          refidx+=1;
        }
        else if (results[i]=='s') {
          if (hypbufferedtxt.length>0) {
            hypbufferedtxt += addOneWord(hypwords[hypidx]);
          }
          else {
            hypbufferedtxt = hypwords[hypidx];
          }
          hypidx+=1;
          if (refbufferedtxt.length>0) {
            refbufferedtxt += addOneWord(refwords[refidx]);
          }
          else {
            refbufferedtxt = refwords[refidx];
          }
          refidx+=1;
        }
        else if (results[i]=='i') {
          if (hypbufferedtxt.length>0) {
            hypbufferedtxt += addOneWord(hypwords[hypidx]);
          }
          else {
            hypbufferedtxt = hypwords[hypidx];
          }
          hypidx+=1;
        }
        else { // 'e'
          if (hypbufferedtxt.length>0) {
            // 出力保留中の間違いを<del>で出力する
            outputtxt +=  " " + "<del>" + hypbufferedtxt + "</del>";
            hypbufferedtxt = "";
          }
          if (refbufferedtxt.length>0) {
            // 出力保留中の正解ワードを<ins>で出力する
            outputtxt += " " + "<ins>" + refbufferedtxt + "</ins>";
            refbufferedtxt = "";
          }
          // 今注目している正解ワードを普通に出力する
          if (outputtxt.length>0) {
            outputtxt += addOneWord(refwords[refidx]);
          }
          else {
            outputtxt = refwords[refidx];
          }
          refidx+=1;
          hypidx+=1;
        }
      }
      // 出力保留中の間違い、正解ワードを出力する。最後のワードが正解していない場合に必要となる。
      if (hypbufferedtxt.length>0) {
        // 出力保留中の間違いを<del>で出力する
        outputtxt += " " + "<del>" + hypbufferedtxt + "</del>";
        hypbufferedtxt = "";
      }
      if (refbufferedtxt.length>0) {
        // 出力保留中の正解ワードを<ins>で出力する
        outputtxt += " " + "<ins>" + refbufferedtxt + "</ins>";
        refbufferedtxt = "";
      }
      // 出力
      return outputtxt;
  }
  
  // キーワードの認識結果を表に作成する
  function addKeywordTable(words, results)
  {
    $('table').css('border', '1px solid');
   //ヘッダーの表示
    var tr = $('<tr />');
    var head_word = $('<th />').text('キーワード');
    var head_result = $('<th />').text('認識結果');
    tr.append(head_word);
    tr.append(head_result);
    $('#table-header').append(tr);
    
    // キーワードと認識結果表示
   var num_correct=0;
    for (var i=0;i<words.length;i++) {
      tr = $('<tr />');
      var body_word = $('<td />').text(words[i]);
      var body_result = $('<td />').text(results[i]);
      tr.append(body_word);
      tr.append(body_result);
      $('#table-body').append(tr);
      if (results[i]=='○') {
         num_correct++;
      }
    }
    $('th').css('border', '1px solid');
    $('td').css('border', '1px solid');
    $('#keywordpoints').text(num_correct + '/' + words.length);
  }
  
  // キーワードの認識結果の表のデータを削除する
  function removeTableData()
  {
    $('table').css('border', 'none');
    $('th').css('border', 'none');
    $('td').css('border', 'none');
   $('#tablekeywords tr').remove();
  }
  
  let wrr_retcode=-1;
  let wrr_score=-1;
  // 認識スコアを計算するためにデータを送信し、結果を受信して表示する関数
  function submitTextsData (e) {
    let txtref = inEle.val();
    let txthyp = outEle.val();
    let keywrds = wordEle.val();
    resultEle.html("");
    wrrEle.html("");
    removeTableData();
    if ((txtref.length==0) && (txthyp.length==0)) {
      resultEle.html("<p>テキストを入力してください</p>");
      result = 1;
    }
    else {
      $.ajax({
        type: "POST",
        url: "https://calcwer.premium-english.biz/wer.php",
        data: { "ref" : txtref, "hyp": txthyp, "words": keywrds},
        dataType: "json"
      }).done(function(data){
        //console.log(data);
        // style setting
//        $('#label_ref').css('display','block');
//        $('#label_hyp').css('display','block');
        $('#commentarea').css('display','block');
        $('#label_comp').css('display','block');
        $('#label_tablekeywords').css('display','block');
        btn2PDFEle.css('display', 'block');
//        pdfrefEle.css({'border-radius': '2px', 'border':'1px solid #d0d0d0', 'box-shadow': '0 0 2px gray'});
//        pdfhypEle.css({'border-radius': '2px', 'border':'1px solid #d0d0d0', 'box-shadow': '0 0 2px gray'});
        wrrEle.css({'font-weight':'bold'});
        resultEle.css({'border-radius': '2px', 'border':'1px solid #d0d0d0', 'box-shadow': '0 0 2px gray', 'font-weight':'bold'});
        // 値の設定
        idresultEle.html(idinputEle.val() + " 様<br>" + "ユニット: " + nameinputEle.val());
        let d = new Date();
        let month = d.getMonth()+1;
        dateEle.html(d.getFullYear() + "年" + month + "月" + d.getDate() + "日");
//       pdfrefEle.html(txtref);
//        pdfhypEle.html(txthyp);
        resultEle.html(buildWrongCorrect(data.result, data.refwords, data.hypwords));
        wrrEle.html(data.wrr + " 点");
        if (data.keywords.length>0) {
          $('#tablekeywords').css('display','table');
//          $('#keywordpoints').css('display','inline');
          $('#label_tablekeywords').css('display','block')
          addKeywordTable(data.keywords, data.keywordresults);
        }
        else {
          $('#tablekeywords').css('display','none');
//          $('#keywordpoints').css('display','none');
          $('#label_tablekeywords').css('display','none')
        }
        wrr_score = data.wrr;
        wrr_retcode = 0;
      }).fail(function(XMLHttpRequest, status,e) {
        alert(e);
        wrr_retcode = 2;
      });
    }
  }
  
  var inEle = $('#reference'),
      outEle = $('#hypothesis');
      wordEle = $('#words');
      btnSubEle = $('#btnSubmit');
      btnResetEle = $('#btnReset');
      idresultEle = $('#useridresult');
      dateEle = $('#date');
      idinputEle = $('#userid');
      nameinputEle = $('#unitname');
      resultEle = $('#response');
      wrrEle = $('#wrr');
      btn2PDFEle = $('#btn2PDF');
      commentIn = $('#commentInput');
      commentPr = $('#commentPrint');
      commentTxt = $('#commentText');
//     pdfrefEle = $('#output_ref');
//     pdfhypEle = $('#output_hyp');
      
  // PDF保存
  function Print2PDF() {
    document.title=idinputEle.val()+'_'+ nameinputEle.val();
    btn2PDFEle.css('display', 'none');
    $('#commentarea').css('display', 'none');
    commentPr.html(commentIn.val());
    commentPr.css({'border-radius': '2px','border':'1px solid #fff2cc' ,'box-shadow': '0 0 2px gray', 'display':'block'});
    window.print();
    btn2PDFEle.css('display', 'block');
    $('#commentarea').css('display', 'block');
    commentPr.css('display', 'none');
    return 0;
  }
  btn2PDFEle.on('click', function(e) {
    document.title=idinputEle.val()+'_'+ nameinputEle.val();
    btn2PDFEle.css('display', 'none');
    $('#commentarea').css('display', 'none');
    commentPr.html(commentIn.val());
    commentPr.css({'border-radius': '2px','border':'1px solid #fff2cc' ,'box-shadow': '0 0 2px gray', 'display':'block'});
    window.print();
    btn2PDFEle.css('display', 'block');
    $('#commentarea').css('display', 'block');
    commentPr.css('display', 'none');
  });

  // 送信
  btnSubEle.on('click', function(e) {
    let txtref = inEle.val();
    let txthyp = outEle.val();
    let keywrds = wordEle.val();
    resultEle.html("");
    wrrEle.html("");
    removeTableData();
    if ((txtref.length==0) && (txthyp.length==0)) {
      resultEle.html("<p>テキストを入力してください</p>");
    }
    else {
      $.ajax({
        type: "POST",
        url: "https://calcwer.premium-english.biz/wer.php",
        data: { "ref" : txtref, "hyp": txthyp, "words": keywrds},
        dataType: "json"
      }).done(function(data){
        //console.log(data);
        // style setting
//        $('#label_ref').css('display','block');
//        $('#label_hyp').css('display','block');
        $('#commentarea').css('display','block');
        $('#label_comp').css('display','block');
        $('#label_tablekeywords').css('display','block');
        btn2PDFEle.css('display', 'block');
//        pdfrefEle.css({'border-radius': '2px', 'border':'1px solid #d0d0d0', 'box-shadow': '0 0 2px gray'});
//        pdfhypEle.css({'border-radius': '2px', 'border':'1px solid #d0d0d0', 'box-shadow': '0 0 2px gray'});
        wrrEle.css({'font-weight':'bold'});
        resultEle.css({'border-radius': '2px', 'border':'1px solid #d0d0d0', 'box-shadow': '0 0 2px gray', 'font-weight':'bold'});
        // 値の設定
        idresultEle.html(idinputEle.val() + " 様<br>" + "ユニット: " + nameinputEle.val());
        let d = new Date();
        let month = d.getMonth()+1;
        dateEle.html(d.getFullYear() + "年" + month + "月" + d.getDate() + "日");
//       pdfrefEle.html(txtref);
//        pdfhypEle.html(txthyp);
        resultEle.html(buildWrongCorrect(data.result, data.refwords, data.hypwords));
        wrrEle.html(data.wrr + " 点");
        if (data.keywords.length>0) {
          $('#tablekeywords').css('display','table');
//         $('#keywordpoints').css('display','inline');
          $('#label_tablekeywords').css('display','block')
          addKeywordTable(data.keywords, data.keywordresults);
        }
        else {
          $('#tablekeywords').css('display','none');
//          $('#keywordpoints').css('display','none');
          $('#label_tablekeywords').css('display','none')
        }
      }).fail(function(XMLHttpRequest, status,e) {
        alert(e);
      });
    }
  });
      
  // テキスト領域のリセット
  btnResetEle.on('click', function(e) {
    document.title='音声認識スコアの算出';

    btn2PDFEle.css('display', 'none');
    inEle.val("");
    outEle.val("");
    wordEle.val("");
    idinputEle.val("");
    idresultEle.val("");
    nameinputEle.val("");
    dateEle.html("");
//    pdfrefEle.html("");
//    pdfhypEle.html("");
    resultEle.html("");
    wrrEle.val("");
    removeTableData();
    idresultEle.css('display','none');
    $('#commentarea').css('display','none');
//    $('#label_ref').css('display','none');
//    $('#label_hyp').css('display','none');
    $('#label_comp').css('display','none');
    $('#label_tablekeywords').css('display','none');
    $('#keywordcorrectratio').css('display','none');
    
    //pdfrefEle.css({'border-radius': '2px', 'border':'0px solid #d0d0d0', 'box-shadow': 'none'});
    //pdfhypEle.css({'border-radius': '2px', 'border':'0px solid #d0d0d0', 'box-shadow': 'none'});
    resultEle.css({'border-radius': '2px', 'border':'0px solid #d0d0d0', 'box-shadow': 'none', 'font-weight':'bold'});
    

  });
  
  
  //
  // テキストファイルをドラッグ＆ドロップさせるために必要な関数
  //
  
  // ドラッグで画面遷移させない
  inEle
  .on('dragenter', function(e) {
    e.preventDefault();
  })
  .on('dragover', function(e){
    e.preventDefault();
  })
  .on('drop', function(e){
    e.preventDefault();
    var files = e.originalEvent.dataTransfer.files;

    // テキスト表示
    for (var i=0; i<files.length; i++) {
      if (files[i].type === 'text/plain') {
        var reader = new FileReader();
        //エラー処理
        reader.onerror = function(e) {
          console.log('error', e.target.error.code);
        }
        //読み込み後の処理
        reader.onload = function(e){
          if (e.target.result.length>0) {
            inEle.val(e.target.result);
          }
        };
        //reader.readAsText(files[i], 'utf-8');
        reader.readAsText(files[i]);
      }
    }
  });
  
    // ドラッグで画面遷移させない
  outEle
  .on('dragenter', function(e) {
    e.preventDefault();
  })
  .on('dragover', function(e){
    e.preventDefault();
  })
  .on('drop', function(e){
    e.preventDefault();
    var files = e.originalEvent.dataTransfer.files;

    // テキスト表示
    for (var i=0; i<files.length; i++) {
      if (files[i].type === 'text/plain') {
        var reader = new FileReader();
        //エラー処理
        reader.onerror = function(e) {
          console.log('error', e.target.error.code);
        }
        //読み込み後の処理
        reader.onload = function(e){
          if (e.target.result.length>0) {
             outEle.val(e.target.result)
          }
        };
        //reader.readAsText(files[i], 'utf-8');
        reader.readAsText(files[i]);
      }
    }
  });
  
  // ドラッグで画面遷移させない
  wordEle
  .on('dragenter', function(e) {
    e.preventDefault();
  })
  .on('dragover', function(e){
    e.preventDefault();
  })
  .on('drop', function(e){
    e.preventDefault();
    var files = e.originalEvent.dataTransfer.files;

    // テキスト表示
    for (var i=0; i<files.length; i++) {
      if (files[i].type === 'text/plain') {
        var reader = new FileReader();
        //エラー処理
        reader.onerror = function(e) {
          console.log('error', e.target.error.code);
        }
        //読み込み後の処理
        reader.onload = function(e){
          if (e.target.result.length>0) {
             wordEle.val(e.target.result)
          }
        };
        //reader.readAsText(files[i], 'utf-8');
        reader.readAsText(files[i]);
      }
    }
  });
  
  // ドラッグで画面遷移させない
  commentIn
  .on('dragenter', function(e) {
    e.preventDefault();
  })
  .on('dragover', function(e){
    e.preventDefault();
  })
  .on('drop', function(e){
    e.preventDefault();
    var files = e.originalEvent.dataTransfer.files;

    // テキスト表示
    for (var i=0; i<files.length; i++) {
      if (files[i].type === 'text/plain') {
        var reader = new FileReader();
        //エラー処理
        reader.onerror = function(e) {
          console.log('error', e.target.error.code);
        }
        //読み込み後の処理
        reader.onload = function(e){
          if (e.target.result.length>0) {
             commentIn.val(e.target.result)
          }
        };
        //reader.readAsText(files[i], 'utf-8');
        reader.readAsText(files[i]);
      }
    }
  });
//});