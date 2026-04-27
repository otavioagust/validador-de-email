const validarEmail = require("./emailValidator");

describe("Validação de Email", () => {

  test("Email válido", () => {
    expect(validarEmail("teste@email.com")).toBe(true);
  });

  test("Sem @", () => {
    expect(validarEmail("testeemail.com")).toBe(false);
  });

  test("Sem domínio", () => {
    expect(validarEmail("teste@")).toBe(false);
  });

  test("Com espaço", () => {
    expect(validarEmail("teste @email.com")).toBe(false);
  });

  test("Vazio", () => {
    expect(validarEmail("")).toBe(false);
  });

  test("Null", () => {
    expect(validarEmail(null)).toBe(false);
  });

  test("Subdomínio", () => {
    expect(validarEmail("user@mail.example.com")).toBe(true);
  });

});