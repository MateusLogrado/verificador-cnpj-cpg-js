const tirar = (string) => {
  if (string == undefined) return undefined;
  const array = string.split("");

  if (
    array[2] === "." &&
    array[6] === "." &&
    array[10] === "/" &&
    array[15] === "-"
  ) {
    return string.replace(/\D/g, "");
  } else if (array[3] === "." && array[7] === "." && array[11] === "-") {
    return string.replace(/\D/g, "");
  } else {
    return "Não tem formatado permitido";
  }
};

module.exports = tirar;
