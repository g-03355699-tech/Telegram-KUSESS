function doPost(e){

  const data = JSON.parse(e.postData.contents);


  saveAttendance(data);


  let message =
  "📢 <b>KEHADIRAN MURID</b>\n\n" +
  "Nama: " + data.nama +
  "\nID: " + data.id +
  "\nKelas: " + data.kelas +
  "\nStatus: " + data.status;


  sendTelegram(message);


  return ContentService
  .createTextOutput("OK");

}