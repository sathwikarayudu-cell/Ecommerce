import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: any[] = [];
  private cartSubject = new BehaviorSubject<any[]>([]);

  constructor() {
    const savedCart = localStorage.getItem('ecommerce_cart');
    if (savedCart) {
      try {
        this.cartItems = JSON.parse(savedCart);
        this.cartSubject.next(this.cartItems);
      } catch (e) {
        console.error('Error parsing cart from local storage', e);
      }
    }
  }

  private saveCart() {
    localStorage.setItem('ecommerce_cart', JSON.stringify(this.cartItems));
  }

  get cart$() {
    return this.cartSubject.asObservable();
  }

  addToCart(product: any) {
    const existing = this.cartItems.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cartItems.push({ ...product, quantity: 1 });
    }
    this.cartSubject.next(this.cartItems);
    this.saveCart();
  }

  removeFromCart(productId: string) {
    this.cartItems = this.cartItems.filter(item => item.id !== productId);
    this.cartSubject.next(this.cartItems);
    this.saveCart();
  }

  clearCart() {
    this.cartItems = [];
    this.cartSubject.next(this.cartItems);
    this.saveCart();
  }

  getCartItems() {
    return this.cartItems;
  }
}
