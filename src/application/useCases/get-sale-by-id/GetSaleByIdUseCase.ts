import { ISaleRepository } from '@/domain/interfaces/ISaleRepository'
import { Sale } from '@/domain/entities/Sale'

export class GetSaleByIdUseCase {
  constructor(private readonly saleRepository: ISaleRepository) {}

  async execute(saleId: string): Promise<Sale> {
    const sale = await this.saleRepository.findById(saleId)
    if (!sale) throw new Error(`Sale not found`)
    return sale
  }
}
