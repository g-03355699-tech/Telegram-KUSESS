const Logger={
info:(m,msg)=>console.log(`[INFO][${m}] ${msg}`),
success:(m,msg)=>console.log(`[SUCCESS][${m}] ${msg}`),
warning:(m,msg)=>console.log(`[WARNING][${m}] ${msg}`),
error:(m,msg)=>console.log(`[ERROR][${m}] ${msg}`)
};
