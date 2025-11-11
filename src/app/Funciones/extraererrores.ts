

export function extraerErrores(obj:any):string[]
{
    const err = obj.error.errors;
    
    let errorMessages:string[]=[];


    for (let campo in err){
        const mensajesConCampos = err[campo].map((mensaje:string)=>`${campo}: ${mensaje}`);
        errorMessages.push(...mensajesConCampos);

    }

    return errorMessages;
}