function saveAttendance(data){

  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sheet = ss.getSheetByName("Kehadiran");

  sheet.appendRow([
    new Date(),
    data.nama,
    data.id,
    data.kelas,
    data.status
  ]);

}