var verificar = require("./verificador.js");

test("cpf/cnpj valido com/sem mascara", () => {
  expect(verificar("471.913.860-88")).toBe("CPF");
  expect(verificar("47191386088")).toBe("CPF");
  expect(verificar("19.730.469/0001-04")).toBe("CNPJ");
  expect(verificar("19730469000104")).toBe("CNPJ");
});
