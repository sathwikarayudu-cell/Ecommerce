import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../services/product.service';
import { CartService } from '../../../services/cart.service';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="user-container">
      <!-- Hero Section -->
      <div class="hero-section glass-panel">
        <div class="hero-content">
          <h1>Discover Your Style</h1>
          <p>Shop the latest trends and exclusive offers.</p>
          <button class="btn btn-hero" (click)="scrollToProducts()">Shop Now</button>
        </div>
      </div>
      
      <!-- Category Filters -->
      <div class="category-filters" id="products-section">
        <button 
          *ngFor="let cat of categories" 
          class="category-pill" 
          [class.active]="selectedCategory === cat"
          (click)="selectCategory(cat)">
          {{ cat }}
        </button>
      </div>

      <!-- Product Grid -->
      <div class="products-grid">
        <div class="product-card" *ngFor="let p of filteredProducts">
          <div class="img-container">
            <img *ngIf="p.image && !p.image.startsWith('http')" [src]="'http://localhost:8080/uploads/' + p.image" [alt]="p.name" (error)="p.image = null">
            <img *ngIf="p.image && p.image.startsWith('http')" [src]="p.image" [alt]="p.name" (error)="p.image = null">
            <img *ngIf="!p.image" src="data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22300%22%20height%3D%22300%22%3E%3Crect%20width%3D%22300%22%20height%3D%22300%22%20fill%3D%22%23e2e8f0%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2220%22%20fill%3D%22%2364748b%22%3ENo%20Image%3C%2Ftext%3E%3C%2Fsvg%3E" [alt]="p.name">
            <div class="overlay">
               <button class="btn-add-to-cart" (click)="addToCart(p)">
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                 Add to Cart
               </button>
            </div>
          </div>
          <div class="card-content">
            <span class="category">{{ p.category }}</span>
            <h3 class="product-name" [title]="p.name">{{ p.name }}</h3>
            <div class="footer">
              <span class="price">\${{ p.price }}</span>
            </div>
          </div>
        </div>
        
        <div *ngIf="filteredProducts.length === 0" class="no-products">
          <p>No products found in this category.</p>
        </div>
      </div>
    </div>
    
    <!-- Zepto style Floating Cart Bar -->
    <div class="floating-cart-bar" *ngIf="cartItemCount > 0" routerLink="/cart">
      <div class="cart-info">
        <span class="item-count">{{ cartItemCount }} item{{ cartItemCount > 1 ? 's' : '' }}</span>
        <span class="cart-total">\${{ cartTotal | number:'1.2-2' }}</span>
      </div>
      <div class="cart-action">
        View Cart <span class="arrow">→</span>
      </div>
    </div>
    
    <div class="toaster" [class.show]="showToaster">Added to Cart!</div>
  `,
  styles: [`
    .user-container { padding: 20px; max-width: 1400px; margin: 0 auto; padding-bottom: 100px; }
    
    .hero-section { 
      background: linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(168,85,247,0.2) 100%), url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=2000') center/cover;
      height: 350px; 
      border-radius: 20px; 
      display: flex; 
      align-items: center; 
      padding: 0 50px; 
      margin-bottom: 40px; 
      position: relative;
      overflow: hidden;
    }
    .hero-section::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(15, 23, 42, 0.6);
    }
    .hero-content { 
      position: relative; 
      z-index: 1; 
      max-width: 500px; 
    }
    .hero-content h1 { 
      font-size: 3rem; 
      margin: 0 0 10px 0; 
      font-weight: 800; 
      color: white; 
      line-height: 1.2;
    }
    .hero-content p { 
      color: #cbd5e1; 
      font-size: 1.1rem; 
      margin-bottom: 25px; 
    }
    .btn-hero { 
      background: white; 
      color: var(--bg-dark); 
      font-weight: 700; 
      padding: 12px 30px; 
      font-size: 1.1rem;
      border-radius: 30px;
    }
    .btn-hero:hover {
      background: var(--primary);
      color: white;
    }
    
    .category-filters { 
      display: flex; 
      gap: 15px; 
      margin-bottom: 30px; 
      overflow-x: auto; 
      padding-bottom: 10px;
      scrollbar-width: thin;
    }
    .category-pill { 
      background: rgba(255,255,255,0.05); 
      border: 1px solid var(--border); 
      color: white; 
      padding: 8px 20px; 
      border-radius: 20px; 
      cursor: pointer; 
      white-space: nowrap; 
      transition: all 0.3s; 
      font-family: inherit;
    }
    .category-pill:hover, .category-pill.active { 
      background: var(--primary); 
      border-color: var(--primary); 
    }
    
    .products-grid { 
      display: grid; 
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); 
      gap: 25px; 
    }
    .product-card { 
      background: rgba(30, 41, 59, 0.6); 
      border: 1px solid var(--border); 
      border-radius: 16px; 
      overflow: hidden; 
      display: flex; 
      flex-direction: column; 
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); 
    }
    .product-card:hover { 
      transform: translateY(-8px); 
      box-shadow: 0 12px 30px rgba(0,0,0,0.4); 
      border-color: rgba(99,102,241,0.5);
    }
    
    .img-container { 
      height: 200px; 
      position: relative; 
      background: white; 
      padding: 20px; 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      overflow: hidden;
    }
    .img-container img { 
      max-width: 100%; 
      max-height: 100%; 
      object-fit: contain; 
      transition: transform 0.5s;
    }
    .product-card:hover .img-container img {
      transform: scale(1.05);
    }
    
    .overlay {
      position: absolute;
      bottom: -50px;
      left: 0; right: 0;
      display: flex;
      justify-content: center;
      padding: 15px;
      background: linear-gradient(transparent, rgba(0,0,0,0.7));
      transition: bottom 0.3s;
    }
    .product-card:hover .overlay {
      bottom: 0;
    }
    .btn-add-to-cart {
      background: var(--primary);
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
      cursor: pointer;
      width: 100%;
      justify-content: center;
      box-shadow: 0 4px 15px rgba(99,102,241,0.4);
    }
    .btn-add-to-cart:hover {
      background: var(--primary-hover);
    }
    
    .card-content { 
      padding: 20px; 
      display: flex; 
      flex-direction: column; 
      flex-grow: 1; 
    }
    .category { 
      font-size: 0.75rem; 
      color: #94a3b8; 
      text-transform: uppercase; 
      letter-spacing: 1px;
      margin-bottom: 8px; 
    }
    .product-name { 
      margin: 0 0 15px 0; 
      font-size: 1.05rem; 
      font-weight: 500; 
      color: white; 
      display: -webkit-box; 
      -webkit-line-clamp: 2; 
      -webkit-box-orient: vertical; 
      overflow: hidden; 
      line-height: 1.4; 
    }
    
    .footer { 
      margin-top: auto; 
      display: flex; 
      justify-content: space-between; 
      align-items: center; 
    }
    .price { 
      font-size: 1.25rem; 
      font-weight: 700; 
      color: white; 
    }
    
    .no-products {
      grid-column: 1 / -1;
      text-align: center;
      padding: 50px;
      color: var(--text-muted);
      font-size: 1.2rem;
    }
    
    .floating-cart-bar { 
      position: fixed; 
      bottom: 20px; 
      left: 50%; 
      transform: translateX(-50%); 
      width: 90%; 
      max-width: 400px; 
      background: linear-gradient(135deg, #10b981, #059669); 
      padding: 15px 20px; 
      border-radius: 12px; 
      display: flex; 
      justify-content: space-between; 
      align-items: center; 
      cursor: pointer; 
      box-shadow: 0 10px 25px rgba(16, 185, 129, 0.4); 
      z-index: 100; 
      transition: transform 0.2s; 
    }
    .floating-cart-bar:hover { transform: translateX(-50%) translateY(-3px); }
    .cart-info { display: flex; flex-direction: column; }
    .item-count { font-size: 0.8rem; color: rgba(255,255,255,0.9); font-weight: 500; }
    .cart-total { font-size: 1.1rem; font-weight: 700; color: white; }
    .cart-action { color: white; font-weight: 600; display: flex; align-items: center; gap: 8px; }
    .arrow { font-size: 1.2rem; }
    
    @media (max-width: 768px) {
      .hero-section { padding: 0 20px; height: 250px; }
      .hero-content h1 { font-size: 2rem; }
    }
  `]
})
export class UserDashboardComponent implements OnInit {
  products: any[] = [];
  showToaster = false;
  cartItemCount = 0;
  cartTotal = 0;
  selectedCategory = 'All';

  constructor(private productService: ProductService, private cartService: CartService) { }

  ngOnInit() {
    this.productService.getProducts().subscribe((res: any) => this.products = res);

    this.cartService.cart$.subscribe(items => {
      this.cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);
      this.cartTotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    });
  }

  get categories() {
    return ['All', ...new Set(this.products.map(p => p.category).filter(c => c))];
  }

  get filteredProducts() {
    return this.selectedCategory === 'All'
      ? this.products
      : this.products.filter(p => p.category === this.selectedCategory);
  }

  selectCategory(cat: string) {
    this.selectedCategory = cat;
  }

  scrollToProducts() {
    document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
  }

  addToCart(product: any) {
    this.cartService.addToCart(product);
    this.showToaster = true;
    setTimeout(() => this.showToaster = false, 2000);
  }
}
