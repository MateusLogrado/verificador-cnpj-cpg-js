const tirar = (texto) => {
  if(texto === null || texto === undefined){
    return false
  }

    return texto.replace(/[^a-zA-Z0-9]/g, "").toUpperCase()
};

module.exports = tirar
