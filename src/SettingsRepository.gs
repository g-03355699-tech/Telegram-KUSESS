const SettingsRepository={
get(parameter){
 const sh=SpreadsheetApp.openById(CONFIG.SYSTEM_SHEET_ID).getSheetByName(SHEET.SETTINGS);
 const d=sh.getDataRange().getDisplayValues();
 for(let i=1;i<d.length;i++) if(d[i][0]===parameter) return d[i][1];
 return "";
},
set(parameter,value){
 const sh=SpreadsheetApp.openById(CONFIG.SYSTEM_SHEET_ID).getSheetByName(SHEET.SETTINGS);
 const d=sh.getDataRange().getDisplayValues();
 for(let i=1;i<d.length;i++) if(d[i][0]===parameter){sh.getRange(i+1,2).setValue(value);return;}
 sh.appendRow([parameter,value]);
}
};
