import { Product } from '@/domain/entities/Product'
import { IProductRepository } from '@/domain/interfaces/IProductRepository'

export class ProductRepositoryMemory implements IProductRepository {
  private products: Product[] = [
    new Product('p1', 'Mouse', 99.9, 'Gaming mouse', 10),
    new Product('p2', 'Teclado', 199.9, 'Mechanical Keyboard', 5)
  ]

  async findById(id: string): Promise<Product | null> {
    const product = this.products.find((p) => p.getId() === id)
    return product || null
  }
}
