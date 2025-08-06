import { Request, Response } from 'express'

import { CreateSaleUseCase } from '@/application/useCases/create-sale/CreateSaleUseCase'
import { GetSaleByIdUseCase } from '@/application/useCases/get-sale-by-id/GetSaleByIdUseCase'

import { UserRepositoryMemory } from '@/infrastructure/repositories/UserRepositoryMemory'
import { SaleRepositoryMemory } from '@/infrastructure/repositories/SaleRepositoryMemory'
import { ProductRepositoryMemory } from '@/infrastructure/repositories/ProductRepositoryMemory'
import { CustomerRepositoryMemory } from '@/infrastructure/repositories/CustomerRepositoryMemory'

import { saleRepositoryMemoryInstance } from '@/infrastructure/repositories/SaleRepositoryMemory'

export class SaleController {
  async create(req: Request, res: Response) {
    try {
      const { customerId, userId, items } = req.body

      const useCase = new CreateSaleUseCase(
        new ProductRepositoryMemory(),
        new UserRepositoryMemory(),
        new CustomerRepositoryMemory(),
        new SaleRepositoryMemory()
      )

      const sale = await useCase.execute({
        customerId,
        userId,
        items
      })

      return res.status(201).json({
        saleId: sale.getId(),
        total: sale.getTotal(),
        items: sale.getItems().map((i) => ({
          productName: i.getProductName(),
          quantity: i.getQuantity(),
          price: i.getPrice()
        }))
      })
    } catch (error: any) {
      return res.status(400).json({ error: error.message })
    }
  }

  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params
      const useCase = new GetSaleByIdUseCase(saleRepositoryMemoryInstance)
      const sale = await useCase.execute(id!)

      return res.json({
        saleId: sale.getId(),
        total: sale.getTotal(),
        customer: sale.getCustomer().getName(),
        user: sale.getUser().getName(),
        date: sale.getDate(),
        items: sale.getItems().map((i) => ({
          product: i.getProductName(),
          price: i.getPrice(),
          quantity: i.getQuantity()
        }))
      })
    } catch (error: any) {
      return res.status(404).json({ error: error.message })
    }
  }
}
