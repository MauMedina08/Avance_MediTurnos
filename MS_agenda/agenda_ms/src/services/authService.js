const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../db/connection");

exports.register = async (username, password) => {
  const hash = await bcrypt.hash(password, 10);
  await pool.query(
    "INSERT INTO usuarios (username, password) VALUES ($1, $2)",
    [username, hash]
  );
};

exports.login = async (username, password) => {
  const result = await pool.query(
    "SELECT * FROM usuarios WHERE username = $1",
    [username]
  );
  if (result.rows.length === 0) throw new Error("Usuario no encontrado");
  const user = result.rows[0];
  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) throw new Error("Contraseña incorrecta");
  const token = jwt.sign(
    { id: user.id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
  return token;
};
