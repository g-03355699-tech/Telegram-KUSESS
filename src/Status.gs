function getStatus(uniqueID){

  const ss =
    SpreadsheetApp.openById(SYSTEM_SHEET_ID);

  const sheet =
    ss.getSheetByName("Status Semasa");


  const data =
    sheet.getDataRange().getDisplayValues();


  for(let i=1;i<data.length;i++){

    if(data[i][0] == uniqueID){

      return {

        row:i+1,
        telegramKeluar:data[i][7],
        telegramMasuk:data[i][8]

      };

    }

  }


  return null;

}
function saveStatus(data){

  const ss =
    SpreadsheetApp.openById(SYSTEM_SHEET_ID);

  const sheet =
    ss.getSheetByName("Status Semasa");


  sheet.appendRow([

    data.uniqueID,
    data.idapdm,
    data.status,
    data.tarikhKeluar,
    data.masaKeluar,
    data.tarikhMasuk,
    data.masaMasuk,
    data.telegramKeluar,
    data.telegramMasuk

  ]);

}
function testStatus(){

  const data = {

    uniqueID: "LVDKEK3R",
    idapdm: "221001134272",
    status: "KELUAR",
    tarikhKeluar: "7/13/2026",
    masaKeluar: "4:51:26 PM",
    tarikhMasuk: "",
    masaMasuk: "",
    telegramKeluar: "BELUM",
    telegramMasuk: ""

  };


  saveStatus(data);


  Logger.log("Status berjaya disimpan");

}
function updateTelegramStatus(uniqueID, type){

  const ss =
    SpreadsheetApp.openById(SYSTEM_SHEET_ID);


  const sheet =
    ss.getSheetByName("Status Semasa");


  const data =
    sheet.getDataRange().getValues();


  for(let i=1;i<data.length;i++){

    if(data[i][0] == uniqueID){

      if(type=="KELUAR"){

        sheet.getRange(i+1,8)
        .setValue("YA");

      }


      if(type=="MASUK"){

        sheet.getRange(i+1,9)
        .setValue("YA");

      }


      break;

    }

  }

}
function createOrUpdateStatus(data){

  const existing =
    getStatus(data.uniqueID);


  if(existing){

    return existing;

  }


  saveStatus(data);


  return null;

}