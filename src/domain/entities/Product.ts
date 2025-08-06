export class Product {
  constructor(
    private readonly id: string,
    private name: string,
    private price: number,
    private description: string,
    private stock: number
  ) {
    if (price < 0) throw new Error('Prive must be non-negative')
    if (stock < 0) throw new Error('Stock must be non-negative')
    if (!name.trim()) throw new Error('Name is required')
  }

  getName() {
    return this.name
  }

  getId() {
    return this.id
  }

  getPrice() {
    return this.price
  }

  getDescription() {
    return this.description
  }

  getStock() {
    return this.stock
  }

  decreaseStock(quantity: number) {
    if (quantity > this.stock) {
      throw new Error('Insuficient stock')
    }
    this.stock -= quantity
  }

  hasStock(quantity: number) {
    return this.stock >= quantity
  }
}
