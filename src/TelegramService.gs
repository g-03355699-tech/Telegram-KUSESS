const TelegramService={
send(chatId,msg){
 const url='https://api.telegram.org/bot'+CONFIG.TELEGRAM_TOKEN+'/sendMessage';
 const opt={method:'post',contentType:'application/json',payload:JSON.stringify({chat_id:chatId,text:msg,parse_mode:'HTML'})};
 try{UrlFetchApp.fetch(url,opt);return true;}catch(e){Logger.error('Telegram',e);return false;}
}
};