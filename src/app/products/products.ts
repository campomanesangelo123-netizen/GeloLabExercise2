import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  name: string;
  price: number;
  available: boolean;
  category: string;
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products {
  selectedCategory: string = 'All';

  products: Product[] = [
    { name: 'Premium ID Lace - Black', price: 9.99, available: true, category: 'Premium' },
    { name: 'Neon ID Lace', price: 12.99, available: true, category: 'Premium' },
    { name: 'Classic ID Lace - White', price: 8.99, available: true, category: 'Classic' },
    { name: 'Matcha ID Lace - White', price: 8.99, available: false, category: 'Classic' },
    { name: 'VIP ID Lace', price: 15.99, available: true, category: 'VIP' }
  ];

  cart: Product[] = [];

  addToCart(product: Product) {
    if (!product.available) {
      alert(`${product.name} is out of stock!`);
      return;
    }
    this.cart.push(product);
    alert(`${product.name} added to cart!`);
  }

  removeFromCart(index: number) {
    this.cart.splice(index, 1);
  }

  get total(): number {
    return this.cart.reduce((sum, item) => sum + item.price, 0);
  }

  get filteredProducts(): Product[] {
    if (this.selectedCategory === 'All') {
      return this.products;
    }
    return this.products.filter(
      product => product.category === this.selectedCategory
    );
  }
}