import { ISaleRepository } from '@/domain/interfaces/ISaleRepository'
import { Sale } from '@/domain/entities/Sale'

export class SaleRepositoryMemory implements ISaleRepository {
  private sales: Sale[] = []

  async findById(id: string): Promise<Sale | null> {
    const sale = this.sales.find((s) => s.getId() === id)
    return sale || null
  }

  async save(sale: Sale): Promise<void> {
    this.sales.push(sale)
  }
}

export const saleRepositoryMemoryInstance = new SaleRepositoryMemory()
