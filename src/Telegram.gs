function sendTelegram(message) {

  const url =
    "https://api.telegram.org/bot"
    + TELEGRAM_TOKEN
    + "/sendMessage";


  const payload = {

    chat_id: ADMIN_CHAT_ID,
    text: message,
    parse_mode: "HTML"

  };


  const options = {

    method: "post",
    contentType: "application/json",
    payload: JSON.stringify(payload)

  };


  UrlFetchApp.fetch(url, options);

}
function testTelegram(){

  sendTelegram(
    "✅ Ujian Telegram-KUSESS berjaya!"
  );

}