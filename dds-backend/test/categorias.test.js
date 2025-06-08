const request = require("supertest");
const app = require("../index");

describe("GET /api/categorias", function () {
  it("Devolveria todos los categorias", async function () {
    const res = await request(app)
      .get("/api/categorias")
      .set("content-type", "application/json");
    expect(res.headers["content-type"]).toEqual(
      "application/json; charset=utf-8"
    );
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          IdCategoria: expect.any(Number),
          Nombre: expect.any(String),
        }),
      ])
    );
  });
});


describe("GET /api/categorias/:id", function () {
  it("respond with json containing a single categorias", async function () {
    const res = await request(app)
      .get("/api/categorias/1");
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual(
      expect.objectContaining({
        IdCategoria: 1,
        Nombre: expect.any(String),
      })
    );
  });
});




//FALTA!!!!
// Ejercicio: Implemente los test para métodos faltantes de la webapi de categorías.

describe("Métodos POST, PUT y DELETE de /api/categorias", function () {
  let idCategoriaCreada;

  it("Debería crear una nueva categoría", async function () {
    const nuevaCategoria = { Nombre: "CategoriaTest" };
    const res = await request(app)
      .post("/api/categorias")
      .send(nuevaCategoria)
      .set("content-type", "application/json");
    expect(res.statusCode).toEqual(201);
    expect(res.body).toEqual(
      expect.objectContaining({
        IdCategoria: expect.any(Number),
        Nombre: "CategoriaTest",
      })
    );
    idCategoriaCreada = res.body.IdCategoria;
  });

  it("Debería actualizar la categoría creada", async function () {
    const actualizacion = { Nombre: "CategoriaActualizada" };
    const res = await request(app)
      .put(`/api/categorias/${idCategoriaCreada}`)
      .send(actualizacion)
      .set("content-type", "application/json");
    expect([200, 204]).toContain(res.statusCode);
  });

  it("Debería eliminar la categoría creada", async function () {
    const res = await request(app)
      .delete(`/api/categorias/${idCategoriaCreada}`);
    expect([200, 204]).toContain(res.statusCode);
  });
});
