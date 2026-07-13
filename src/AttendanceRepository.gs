const AttendanceRepository={
_sheet:null,_header:null,
getSheet(){
 if(!this._sheet){
  this._sheet=SpreadsheetApp.openById(CONFIG.SOURCE_SHEET_ID).getSheetByName(SHEET.ATTENDANCE);
 }
 return this._sheet;
},
getHeader(){
 if(!this._header){
  this._header=this.getSheet().getRange(1,1,1,this.getSheet().getLastColumn()).getDisplayValues()[0];
 }
 return this._header;
},
getLastRow(){return this.getSheet().getLastRow();},
getRecords(startRow){
 const sh=this.getSheet();
 const last=sh.getLastRow();
 if(startRow>last)return [];
 const vals=sh.getRange(startRow,1,last-startRow+1,sh.getLastColumn()).getDisplayValues();
 const h=this.getHeader();
 return vals.map(r=>{let o={};h.forEach((c,i)=>o[c]=r[i]);return o;});
}
};
