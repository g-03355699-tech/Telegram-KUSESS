/**
 * Mendapatkan nilai parameter daripada sheet Kawalan
 */
function getSetting(parameter){

  const ss=SpreadsheetApp.openById(SYSTEM_SHEET_ID);

  const sheet=ss.getSheetByName("Kawalan");

  const data=sheet.getDataRange().getDisplayValues();

  for(let i=1;i<data.length;i++){

    if(data[i][0]==parameter){

      return data[i][1];

    }

  }

  return "";

}
/**
 * Mengemaskini parameter dalam sheet Kawalan
 */
function setSetting(parameter,value){

  const ss=SpreadsheetApp.openById(SYSTEM_SHEET_ID);

  const sheet=ss.getSheetByName("Kawalan");

  const data=sheet.getDataRange().getDisplayValues();

  for(let i=1;i<data.length;i++){

    if(data[i][0]==parameter){

      sheet.getRange(i+1,2).setValue(value);

      return;

    }

  }

  sheet.appendRow([parameter,value]);

}