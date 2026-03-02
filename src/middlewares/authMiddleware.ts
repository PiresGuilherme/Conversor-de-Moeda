import { Request, Response, NextFunction } from 'express'

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization

  if (!authHeader) {
    return res.status(401).json({ error: 'É necessario informar Token de acesso' })
  }

  const token = authHeader.replace('Bearer ', '')

  if (token !== process.env.apiToken) {
    return res.status(401).json({ error: 'Token Invalido' })
  }

  next()
}