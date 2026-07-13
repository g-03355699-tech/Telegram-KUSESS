const AttendanceService={
processRecord(r){
 return {
  uniqueId:r[ATTENDANCE_COLUMN.UNIQUE_ID],
  idapdm:r[ATTENDANCE_COLUMN.IDAPDM],
  nama:r[ATTENDANCE_COLUMN.NAME],
  status:r[ATTENDANCE_COLUMN.TIME_IN]? 'MASUK':'KELUAR',
  tarikhKeluar:r[ATTENDANCE_COLUMN.DATE_OUT],
  masaKeluar:r[ATTENDANCE_COLUMN.TIME_OUT],
  tarikhMasuk:r[ATTENDANCE_COLUMN.DATE_IN],
  masaMasuk:r[ATTENDANCE_COLUMN.TIME_IN]
 };
}
};