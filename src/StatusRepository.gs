const StatusRepository={
 sheet(){
  return SpreadsheetApp.openById(CONFIG.SYSTEM_SHEET_ID).getSheetByName(SHEET.STATUS);
 },
 loadMap(){
  const sh=this.sheet();
  const data=sh.getDataRange().getDisplayValues();
  const map={};
  for(let i=1;i<data.length;i++){
    map[data[i][0]]={row:i+1,idapdm:data[i][1],status:data[i][2],
      keluar:data[i][7],masuk:data[i][8]};
  }
  return map;
 },
 upsert(r){
  const sh=this.sheet();
  const m=this.loadMap();
  if(m[r.uniqueId]){
    sh.getRange(m[r.uniqueId].row,2,1,8).setValues([[r.idapdm,r.status,r.tarikhKeluar,r.masaKeluar,r.tarikhMasuk,r.masaMasuk,r.telegramKeluar,r.telegramMasuk]]);
  }else{
    sh.appendRow([r.uniqueId,r.idapdm,r.status,r.tarikhKeluar,r.masaKeluar,r.tarikhMasuk,r.masaMasuk,r.telegramKeluar,r.telegramMasuk]);
  }
 }
};
