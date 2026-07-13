function monitorAttendance(){

  const data = getLatestAttendance();


  if(!data["Unique ID"]){
    return;
  }


  const uniqueID = data["Unique ID"];


  const status = getStatus(uniqueID);



  // =========================
  // MURID KELUAR
  // =========================

  if(
    data["Masa Keluar"] != "" &&
    data["Masa Masuk"] == ""
  ){


    if(
      !status ||
      status.telegramKeluar != "YA"
    ){


      const message =

      "📢 <b>MURID KELUAR ASRAMA</b>\n\n" +

      "👤 Nama : " + data["Nama"] +
      "\n🆔 IDapdm : " + data["IDapdm"] +
      "\n🏫 Kelas : " + data["Kelas"] +
      "\n📌 Sebab : " + data["Sebab"] +
      "\n📅 Tarikh : " + data["Tarikh Keluar"] +
      "\n⏰ Masa : " + data["Masa Keluar"];


      sendTelegram(message);


      updateTelegramStatus(
        uniqueID,
        "KELUAR"
      );


    }

  }



  // =========================
  // MURID MASUK
  // =========================

  if(
    data["Masa Masuk"] != ""
  ){


    if(
      !status ||
      status.telegramMasuk != "YA"
    ){


      const message =

      "✅ <b>MURID TELAH KEMBALI</b>\n\n" +

      "👤 Nama : " + data["Nama"] +
      "\n🆔 IDapdm : " + data["IDapdm"] +
      "\n🏫 Kelas : " + data["Kelas"] +
      "\n📅 Tarikh : " + data["Tarikh Masuk"] +
      "\n⏰ Masa : " + data["Masa Masuk"];


      sendTelegram(message);


      updateTelegramStatus(
        uniqueID,
        "MASUK"
      );


    }

  }

}
function testMonitor(){

  monitorAttendance();

  Logger.log(
    "Monitor selesai"
  );

}