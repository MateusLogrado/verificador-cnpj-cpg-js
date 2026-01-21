const tirar = require("../mascara/tirar")

const verificar = (texto) =>{
    if(texto === null || texto === undefined){
    return false
    }

    const textoLimpo = tirar(texto)

    if(textoLimpo.length === 11){
        return "CPF"
    }else if(textoLimpo.length === 14){
        return "CNPJ"
    }else{
        return false
    }
}

module.exports = {verificar}