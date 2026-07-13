const RegistrationService={
notifyStudent(rec){
 const reg=RegistrationRepository.findByIdapdm(rec.idapdm);
 if(!reg) return false;
 const msg='📢 KUSESS\n\n👤 '+rec.nama+'\nStatus: '+rec.status;
 let ok=false;
 if(reg.chat1) ok=TelegramService.send(reg.chat1,msg)||ok;
 if(reg.chat2) ok=TelegramService.send(reg.chat2,msg)||ok;
 return ok;
}
};