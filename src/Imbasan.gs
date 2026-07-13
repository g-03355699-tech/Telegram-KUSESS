function getLatestAttendance() {

  const ss =
    SpreadsheetApp.openById(SOURCE_SHEET_ID);


  const sheet =
    ss.getSheetByName("Kehadiran");


  const lastRow =
    sheet.getLastRow();


  const lastColumn =
    sheet.getLastColumn();


  const headers =
    sheet.getRange(1,1,1,lastColumn)
    .getDisplayValues()[0];


  const values =
    sheet.getRange(lastRow,1,1,lastColumn)
    .getDisplayValues()[0];


  let record = {};


  for (let i = 0; i < headers.length; i++) {

    record[headers[i]] = values[i];

  }


  Logger.log(record);


  return record;

}

function testLatestAttendance(){

  const data = getLatestAttendance();


  Logger.log(
    "Nama : " + data["Nama"]
  );


  Logger.log(
    "IDapdm : " + data["IDapdm"]
  );


  Logger.log(
    "Keluar : " + data["Masa Keluar"]
  );


  Logger.log(
    "Masuk : " + data["Masa Masuk"]
  );

}