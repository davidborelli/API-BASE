import { User } from '@/domain/entities/User'
import { Customer } from '@/domain/entities/Customer'
import { SaleItem } from '@/domain/entities/SaleItem'

export class Sale {
  constructor(
    private readonly id: string,
    private customer: Customer,
    private user: User,
    private items: SaleItem[] = [],
    private date: Date
  ) {
    if (!customer) throw new Error('Customer cannot be empty')
    if (!user) throw new Error('User cannot be empty')
    if (items.length === 0) throw new Error('Items cannot be empty')
    if (!date) throw new Error('Date must be provided')
  }

  getId() {
    return this.id
  }

  getCustomer() {
    return this.customer
  }

  getUser() {
    return this.user
  }

  getItems() {
    return this.items
  }

  getDate() {
    return this.date
  }

  getTotal() {
    return this.items.reduce((total, item) => total + item.getTotal(), 0)
  }
}
