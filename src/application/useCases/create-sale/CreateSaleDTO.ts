export interface CreateSaleItemInput {
  productId: string
  quantity: number
}

export interface CreateSaleInput {
  customerId: string
  userId: string
  items: CreateSaleItemInput[]
}
