import { randomUUID } from 'crypto'

import { Sale } from '@/domain/entities/Sale'
import { SaleItem } from '@/domain/entities/SaleItem'

import { IUserRepository } from '@/domain/interfaces/IUserRepository'
import { ISaleRepository } from '@/domain/interfaces/ISaleRepository'
import { IProductRepository } from '@/domain/interfaces/IProductRepository'
import { ICustomerRepository } from '@/domain/interfaces/ICustomerRepository'

import { CreateSaleInput } from '@/application/useCases/create-sale/CreateSaleDTO'

export class CreateSaleUseCase {
  constructor(
    private readonly productRepository: IProductRepository,
    private readonly userRepository: IUserRepository,
    private readonly customerRepository: ICustomerRepository,
    private readonly saleRepository: ISaleRepository
  ) {}

  async execute(input: CreateSaleInput): Promise<Sale> {
    const customer = await this.customerRepository.findById(input.customerId)
    if (!customer) throw new Error('Customer not found')

    const user = await this.userRepository.findById(input.userId)
    if (!user) throw new Error('User not found')

    const saleItems: SaleItem[] = []

    for (const item of input.items) {
      const product = await this.productRepository.findById(item.productId)
      if (!product) throw new Error(`Product ${item.productId} not found`)
      if (!product.hasStock(item.quantity))
        throw new Error(`Insuficient stock for product ${product.getName()}`)

      product.decreaseStock(item.quantity)

      saleItems.push(
        new SaleItem(
          product.getId(),
          product.getPrice(),
          item.quantity,
          product.getName()
        )
      )
    }

    const sale = new Sale(randomUUID(), customer, user, saleItems, new Date())
    await this.saleRepository.save(sale)
    return sale
  }
}
