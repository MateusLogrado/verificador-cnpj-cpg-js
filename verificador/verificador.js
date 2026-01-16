const verificar = (string) =>{

    string.includes(".")
    string.includes("-")

    const array = string.split('')

    if(array.lenght === 12){
        return "cpf"
    }else if(array.length === 14){
        return "cnpj"
    }else{
        return "forma invalida"
    }
}

module.exports = {verificar}