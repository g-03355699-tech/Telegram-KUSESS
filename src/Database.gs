function getStudent(studentID) {

  const ss = SpreadsheetApp.openById(SHEET_ID);

  const sheet = ss.getSheetByName("Murid");

  const data = sheet.getDataRange().getValues();


  for (let i = 1; i < data.length; i++) {

    if (data[i][0] == studentID) {

      return {
        id: data[i][0],
        nama: data[i][1],
        kelas: data[i][2],
        telegram: data[i][3]
      };

    }

  }

  return null;

}
function testGetStudent(){

  const student = getStudent("TEST001");


  if(student){

    Logger.log(student);

  }
  else{

    Logger.log("Murid tidak dijumpai");

  }

}