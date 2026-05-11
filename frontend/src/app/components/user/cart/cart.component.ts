import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cart-container">
      <div class="glass-panel cart-panel">
        <h2>Your Shopping Cart</h2>
        
        <div *ngIf="cartItems.length === 0" class="empty-cart">
          <p>Your cart is empty.</p>
        </div>

        <div *ngIf="cartItems.length > 0">
          <div class="cart-item glass-panel" *ngFor="let item of cartItems">
            <img [src]="getImageUrl(item.image)" alt="img" class="item-img" (error)="item.image = null">
            <div class="item-details">
              <h3>{{ item.name }}</h3>
              <p class="category">{{ item.category }}</p>
            </div>
            <div class="item-actions">
              <span class="price">\${{ item.price }}</span>
              <span class="qty">Qty: {{ item.quantity }}</span>
              <button class="btn btn-remove" (click)="removeItem(item.id)">Remove</button>
            </div>
          </div>
          
          <div class="cart-summary">
            <div class="total">Total: \${{ getTotal() | number:'1.2-2' }}</div>
            <button class="btn btn-checkout" (click)="placeOrder()">Place Order</button>
          </div>
        </div>
      </div>
    </div>
    
    <div class="toaster" [class.show]="showToaster">Order Placed Successfully!</div>
  `,
  styles: [`
    .cart-container { padding: 40px; max-width: 800px; margin: 0 auto; }
    .cart-panel { padding: 40px; }
    .empty-cart { text-align: center; color: var(--text-muted); padding: 40px 0; }
    .cart-item { display: flex; align-items: center; padding: 20px; margin-bottom: 15px; background: rgba(255,255,255,0.02); }
    .item-img { width: 80px; height: 80px; border-radius: 8px; object-fit: cover; margin-right: 20px; }
    .item-details { flex-grow: 1; }
    .item-details h3 { margin: 0 0 5px 0; }
    .category { font-size: 0.8rem; color: var(--primary); margin: 0; }
    .item-actions { display: flex; align-items: center; gap: 20px; }
    .price { font-weight: 700; font-size: 1.2rem; }
    .qty { color: var(--text-muted); }
    .btn-remove { background: rgba(239, 68, 68, 0.2); color: #ef4444; }
    .btn-remove:hover { background: #ef4444; color: white; }
    .cart-summary { margin-top: 30px; padding-top: 20px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
    .total { font-size: 1.5rem; font-weight: 700; }
    .btn-checkout { padding: 12px 30px; font-size: 1.1rem; background: linear-gradient(135deg, #6366f1, #a855f7); }
  `]
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  showToaster = false;

  constructor(private cartService: CartService) { }

  getImageUrl(image: string): string {
    if (!image) return 'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2280%22%20height%3D%2280%22%3E%3Crect%20width%3D%2280%22%20height%3D%2280%22%20fill%3D%22%23e2e8f0%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2212%22%20fill%3D%22%2364748b%22%3EN%2FA%3C%2Ftext%3E%3C%2Fsvg%3E';
    if (image.startsWith('http')) return image;
    return 'http://localhost:8080/uploads/' + image;
  }

  ngOnInit() {
    this.cartService.cart$.subscribe(items => this.cartItems = items);
  }

  removeItem(id: string) {
    this.cartService.removeFromCart(id);
  }

  getTotal() {
    return this.cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }

  placeOrder() {
    this.showToaster = true;
    this.cartService.clearCart();
    setTimeout(() => this.showToaster = false, 3000);
  }
}
