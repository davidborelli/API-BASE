import { Router } from 'express'
import { SaleController } from '../controllers/SalesController'

export const salesRouter = Router()
const saleController = new SaleController()

salesRouter.post('/', (req, res) => saleController.create(req, res))
salesRouter.get('/:id', (req, res) => saleController.getById(req, res))
