import { Router } from 'express'
import { convertController } from '../controllers/convertController'
import { authMiddleware } from '../middlewares/authMiddleware'

const router = Router()

router.post('/convert',authMiddleware, (req, res) => {
  const convertCoin = new convertController()
  convertCoin.convertCoin(req,res)
})

export default router