// CONTROLADOR: recibe la petición, valida, llama al modelo y elige la vista.

const Personal = require("../models/personal.model");

// Dibuja la página: siempre trae la lista actual desde la base de datos.
async function renderizar(res, {
  status = 200,
  datos = {},
  error = null,
  guardado = false
}) {
  let personas = [];
  try {
    personas = await Personal.listar();
  } catch (err) {
    console.error(err);
    status = 500;
    error = error || "No se pudo conectar con la base de datos. Revisa que MariaDB esté encendido.";
  }

  res.status(status).render("index", {
    datos: {
      nombre: datos.nombre || "",
      edad: datos.edad || "",
      ciudad: datos.ciudad || "",
      telefono: datos.telefono || "",
      sexo: datos.sexo || "",
      email: datos.email || "",
      fechanac: datos.fechanac || "",
      salario: datos.salario || "",
      profesion: datos.profesion || ""
    },
    personas,
    error,
    guardado
  });
}

// GET /
exports.mostrarFormulario = (req, res) => {
  renderizar(res, { guardado: req.query.guardado === "1" });
};

// POST /guardar
exports.guardar = async (req, res) => {
  const datos = {
    nombre: (req.body.nombre || "").trim(),
    edad: (req.body.edad || "").trim(),
    ciudad: (req.body.ciudad || "").trim(),
    telefono: (req.body.telefono || "").trim(),
    sexo: (req.body.sexo || "").trim(),
    email: (req.body.email || "").trim(),
    fechanac: (req.body.fechanac || "").trim(),
    salario: (req.body.salario || "").trim(),
    profesion: (req.body.profesion || "").trim()
  };

  const edadNum = Number(datos.edad);
  const salarioNum = Number(datos.salario);

  // Validaciones en el servidor
  if (datos.nombre === "" || datos.nombre.length > 100) {
    return renderizar(res, { status: 400, datos, error: "Escribe un nombre (máximo 100 letras)." });
  }

  if (datos.edad === "" || !Number.isInteger(edadNum) || edadNum < 0 || edadNum > 120) {
    return renderizar(res, { status: 400, datos, error: "La edad debe ser un número entero entre 0 y 120." });
  }

  if (datos.ciudad === "" || datos.ciudad.length > 100) {
    return renderizar(res, { status: 400, datos, error: "Escribe una ciudad (máximo 100 letras)." });
  }

  if (datos.telefono === "" || datos.telefono.length > 20) {
    return renderizar(res, { status: 400, datos, error: "Escribe un teléfono válido (máximo 20 caracteres)." });
  }

  if (datos.sexo === "") {
    return renderizar(res, { status: 400, datos, error: "Selecciona el sexo." });
  }

  if (datos.email === "" || !datos.email.includes("@") || datos.email.length > 100) {
    return renderizar(res, { status: 400, datos, error: "Escribe un email válido." });
  }

  if (datos.fechanac === "") {
    return renderizar(res, { status: 400, datos, error: "Selecciona la fecha de nacimiento." });
  }

  if (datos.salario === "" || Number.isNaN(salarioNum) || salarioNum < 0) {
    return renderizar(res, { status: 400, datos, error: "El salario debe ser un número válido mayor o igual a 0." });
  }

  if (datos.profesion === "" || datos.profesion.length > 100) {
    return renderizar(res, { status: 400, datos, error: "Escribe una profesión (máximo 100 letras)." });
  }

  try {
    await Personal.crear({
      nombre: datos.nombre,
      edad: edadNum,
      ciudad: datos.ciudad,
      telefono: datos.telefono,
      sexo: datos.sexo,
      email: datos.email,
      fechanac: datos.fechanac,
      salario: salarioNum,
      profesion: datos.profesion
    });

    res.redirect("/?guardado=1");
  } catch (err) {
    console.error(err);
    renderizar(res, {
      status: 500,
      datos,
      error: "No se pudo guardar en la base de datos. Inténtalo de nuevo."
    });
  }
};