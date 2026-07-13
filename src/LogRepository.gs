const LogRepository={
 sheet(){return SpreadsheetApp.openById(CONFIG.SYSTEM_SHEET_ID).getSheetByName(SHEET.LOG);},
 write(obj){
  this.sheet().appendRow([
    Utilities.formatDate(new Date(),Session.getScriptTimeZone(),"yyyy-MM-dd"),
    Utilities.formatDate(new Date(),Session.getScriptTimeZone(),"HH:mm:ss"),
    obj.uniqueId,obj.idapdm,obj.nama,obj.jenis,obj.chatId,obj.status
  ]);
 }
};
