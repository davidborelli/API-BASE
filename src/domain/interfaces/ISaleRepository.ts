import { Sale } from '@/domain/entities/Sale'

export interface ISaleRepository {
  findById(id: string): Promise<Sale | null>
  save(sale: Sale): Promise<void>
}
