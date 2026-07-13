/**
 * Membaca semua rekod daripada Sheet Kehadiran
 * Google Sheet Sumber (Read Only)
 */
function getAttendanceRecords() {

  const ss = SpreadsheetApp.openById(SOURCE_SHEET_ID);

  const sheet = ss.getSheetByName("Kehadiran");

  const data = sheet.getDataRange().getDisplayValues();

  const header = data.shift();

  return data.map(row => {

    let obj = {};

    header.forEach((h,i)=>{

      obj[h]=row[i];

    });

    return obj;

  });

}