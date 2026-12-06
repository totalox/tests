import { type Request, type Response, Router } from "express";
export const routes = Router();

routes.post("/", (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(401).json({
      error: "Usuário não autorizado",
    });
  }
  try {
    res.status(200).json({
      message: "Home acessado com sucesso",
      user: email,
    });
  } catch (err) {
    res.status(400).send("Erro inesperado: " + err);
  }
  console.log("Operação request concluída");
});
