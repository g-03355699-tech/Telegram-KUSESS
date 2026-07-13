const RegistrationRepository={
 sheet(){return SpreadsheetApp.openById(CONFIG.SYSTEM_SHEET_ID).getSheetByName(SHEET.REGISTRATION);},
 findByIdapdm(id){
  const d=this.sheet().getDataRange().getDisplayValues();
  for(let i=1;i<d.length;i++) if(d[i][0]==id) return {
    idapdm:d[i][0],ic:d[i][1],nama:d[i][2],
    chat1:d[i][3],hub1:d[i][4],chat2:d[i][6],hub2:d[i][7]
  };
  return null;
 }
};
