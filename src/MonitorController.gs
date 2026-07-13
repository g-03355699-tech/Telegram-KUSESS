function runMonitor(){
 const start=Number(SettingsRepository.get(PARAMETER.LAST_ROW)||2);
 const rows=AttendanceRepository.getRecords(start);
 rows.forEach(r=>{
   const rec=AttendanceService.processRecord(r);
   RegistrationService.notifyStudent(rec);
   StatusRepository.upsert({
    uniqueId:rec.uniqueId,idapdm:rec.idapdm,status:rec.status,
    tarikhKeluar:rec.tarikhKeluar,masaKeluar:rec.masaKeluar,
    tarikhMasuk:rec.tarikhMasuk,masaMasuk:rec.masaMasuk,
    telegramKeluar:rec.status==='KELUAR'?1:0,
    telegramMasuk:rec.status==='MASUK'?1:0
   });
 });
 SettingsRepository.set(PARAMETER.LAST_ROW,AttendanceRepository.getLastRow()+1);
}