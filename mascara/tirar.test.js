var tirar = require("./tirar.js");

test("cpf/cnpj valido com mascara", () => {
  expect(tirar("112.113.114-15")).toBe("11211311415");
  expect(tirar("12.113.114/0001-15")).toBe("12113114000115");
  expect(tirar("12.113.1BA/0001-15")).toBe("121131AB000115");
  expect(tirar("12.113.1ab/0001-15")).toBe("121131AB000115");
});

test("cpf/cnpj invalido com mascara", () => {
  expect(tirar("1112.113.114-15")).toBe("111211311415");
  expect(tirar("113.114/0001-15")).toBe("113114000115");
  expect(tirar("mateus e Luciano")).toBe("MATEUSELUCIANO");
  expect(tirar("112.113.1ab/0001-15")).toBe("1121131AB000115");
  expect(tirar("13.1ab/0001-15")).toBe("131AB000115");
  expect(tirar("1.2.11.3.1ab/00-01-15")).toBe("121131AB000115");
});

test("cpf undefined", () => {
  expect(tirar(undefined)).toBeUndefined();
  expect(tirar(null)).toBeNull(null);
});

test("cpf vazio", () => {
  expect(tirar("")).toBe("");
  expect(tirar(" ")).toBe("");
  expect(tirar("    ")).toBe("");
});
