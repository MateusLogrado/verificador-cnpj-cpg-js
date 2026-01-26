var verificar = require("./verificador.js");

test("cpf/cnpj valido com/sem mascara", () => {
  expect(verificar("471.913.860-88")).toBe("CPF");
  expect(verificar("47191386088")).toBe("CPF");
  expect(verificar("19.730.469/0001-04")).toBe("CNPJ");
  expect(verificar("19730469000104")).toBe("CNPJ");
});

test("cpf/cnpj sem caracteres", () => {
  expect(verificar("471 913 860 88")).toBe("CPF");
  expect(verificar("19 730 469 0001 04")).toBe("CNPJ");
});

test("poucos caracteres", () => {
  expect(verificar("4323432")).toBe(false);
  expect(verificar("4344")).toBe(false);
});

test("null ou undefined", () => {
  expect(verificar(null)).toBe(false);
  expect(verificar(undefined)).toBe(false);
  expect(verificar("")).toBe(false);
  expect(verificar("           ")).toBe(false);
  expect(verificar("              ")).toBe(false);
});