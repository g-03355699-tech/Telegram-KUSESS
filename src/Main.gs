function testCore() {

  Logger.info("Core", APP.NAME);

  Logger.info("Version", APP.VERSION);

  Logger.info(
    "LAST_ROW",
    SettingsRepository.get(PARAMETER.LAST_ROW)
  );

}
function testAttendanceRepository(){

  const lastRow=
    AttendanceRepository.getLastRow();

  Logger.info(
    "Attendance",
    "Last Row = "+lastRow
  );

  const records=
    AttendanceRepository.getRecords(lastRow);

  Logger.info(
    "Attendance",
    JSON.stringify(records)
  );

}
function testNewAttendance(){

  const startRow=2;

  const records=
    AttendanceRepository.getRecords(startRow);

  records.forEach(record=>{

    Logger.info(

      "Nama",

      record[
        ATTENDANCE_COLUMN.NAME
      ]

    );

  });

}