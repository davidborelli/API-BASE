export class SaleItem {
  constructor(
    private readonly id: string,
    private price: number,
    private quantity: number,
    private productName: string
  ) {
    if (price <= 0) throw new Error('Price must be greater than zero')
    if (quantity <= 0) throw new Error('Quantity must be greater than zero')
    if (!productName.trim()) throw new Error('Product name cannot be empty')
  }

  getId() {
    return this.id
  }

  getPrice() {
    return this.price
  }

  getQuantity() {
    return this.quantity
  }

  getProductName() {
    return this.productName
  }

  getTotal() {
    return this.price * this.quantity
  }
}
