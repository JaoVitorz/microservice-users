import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Criar novo usuário
export const registerUser = async (req, res) => {
  try {
    const { nome, email, senha, tipo } = req.body;
    if (!nome || !email || !senha)
      return res.status(400).json({ error: "Campos obrigatórios faltando" });

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ error: "Email já cadastrado" });

    const hashed = await bcrypt.hash(senha, 10);
    const user = new User({ nome, email, senha: hashed, tipo });
    await user.save();
    res.status(201).json({ message: "Usuário criado", data: user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login
export const loginUser = async (req, res) => {
  try {
    const { email, senha } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "Usuário não encontrado" });

    const valid = await bcrypt.compare(senha, user.senha);
    if (!valid) return res.status(400).json({ error: "Senha incorreta" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.json({ message: "Login realizado", token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Obter todos os usuários (protegido)
export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-senha");
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Atualizar usuário (protegido)
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const update = req.body;
    if (update.senha) update.senha = await bcrypt.hash(update.senha, 10);
    const user = await User.findByIdAndUpdate(id, update, { new: true });
    if (!user) return res.status(404).json({ error: "Usuário não encontrado" });
    res.json({ message: "Usuário atualizado", data: user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Deletar usuário (protegido)
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await User.findByIdAndDelete(id);
    if (!deleted)
      return res.status(404).json({ error: "Usuário não encontrado" });
    res.json({ message: "Usuário deletado" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
