import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-layout">
      <!-- Admin Content -->
      <div class="admin-main">
        <div class="header">
          <div>
            <h2>Inventory Management</h2>
            <p class="subtitle">Manage your product catalog and inventory</p>
          </div>
          <button class="btn btn-primary" (click)="toggleForm()">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Add New Product
          </button>
        </div>

        <!-- Quick Stats -->
        <div class="stats-grid">
          <div class="stat-card glass-panel">
            <div class="stat-icon bg-blue">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
            </div>
            <div class="stat-details">
              <h3>Total Products</h3>
              <p class="stat-value">{{ products.length }}</p>
            </div>
          </div>
          <div class="stat-card glass-panel">
            <div class="stat-icon bg-purple">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            </div>
            <div class="stat-details">
              <h3>Categories</h3>
              <p class="stat-value">{{ categoriesCount }}</p>
            </div>
          </div>
          <div class="stat-card glass-panel">
            <div class="stat-icon bg-green">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
            </div>
            <div class="stat-details">
              <h3>Avg. Price</h3>
              <p class="stat-value">\${{ averagePrice | number:'1.2-2' }}</p>
            </div>
          </div>
        </div>

        <!-- Products Table -->
        <div class="products-list glass-panel">
          <table class="table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngIf="products.length === 0">
                <td colspan="4" class="text-center empty-state">No products found. Add some to get started!</td>
              </tr>
              <tr *ngFor="let p of products">
                <td>
                  <div class="product-info-cell">
                    <img *ngIf="p.image && !p.image.startsWith('http')" [src]="'http://localhost:8080/uploads/' + p.image" alt="img" class="thumb" (error)="p.image = null">
                    <img *ngIf="p.image && p.image.startsWith('http')" [src]="p.image" alt="img" class="thumb" (error)="p.image = null">
                    <img *ngIf="!p.image" src="data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%3E%3Crect%20width%3D%2250%22%20height%3D%2250%22%20fill%3D%22%23e2e8f0%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20dominant-baseline%3D%22middle%22%20text-anchor%3D%22middle%22%20font-family%3D%22sans-serif%22%20font-size%3D%2210%22%20fill%3D%22%2364748b%22%3EN%2FA%3C%2Ftext%3E%3C%2Fsvg%3E" alt="img" class="thumb">
                    <div class="info-text">
                      <strong>{{ p.name }}</strong>
                      <span class="id-text">ID: {{ p.id ? p.id.substring(0,8) : 'N/A' }}</span>
                    </div>
                  </div>
                </td>
                <td><span class="badge">{{ p.category }}</span></td>
                <td class="price-cell">\${{ p.price | number:'1.2-2' }}</td>
                <td>
                  <div class="action-buttons">
                    <button class="icon-btn btn-edit" (click)="editProduct(p)" title="Edit">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                    </button>
                    <button class="icon-btn btn-delete" (click)="deleteProduct(p.id)" title="Delete">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Slide-out Form Overlay -->
      <div class="form-overlay" [class.active]="showForm">
        <div class="form-panel glass-panel">
          <div class="form-header">
            <h3>{{ editingId ? 'Edit Product' : 'Add New Product' }}</h3>
            <button class="close-btn" (click)="toggleForm()">✕</button>
          </div>
          
          <form (ngSubmit)="onSubmit()" class="admin-form">
            <div class="form-group">
              <label>Product Name</label>
              <input type="text" class="form-control" [(ngModel)]="currentProduct.name" name="name" required>
            </div>
            
            <div class="form-group">
              <label>Category</label>
              <input type="text" class="form-control" [(ngModel)]="currentProduct.category" name="category" required>
            </div>
            
            <div class="form-group">
              <label>Price ($)</label>
              <input type="number" class="form-control" [(ngModel)]="currentProduct.price" name="price" required>
            </div>
            
            <div class="form-group" *ngIf="!editingId">
              <label>Product Image</label>
              <div class="file-upload">
                <input type="file" class="form-control file-input" (change)="onFileSelected($event)" accept="image/*">
                <div class="file-dummy">{{ selectedFile ? selectedFile.name : 'Choose an image or leave empty' }}</div>
              </div>
            </div>
            
            <div class="form-group" *ngIf="editingId">
              <label>Image URL (Editing only supports URL)</label>
              <input type="text" class="form-control" [(ngModel)]="currentProduct.image" name="image">
            </div>
            
            <div class="form-group">
              <label>Description</label>
              <textarea class="form-control" [(ngModel)]="currentProduct.description" name="description" rows="4"></textarea>
            </div>
            
            <div class="form-actions">
              <button type="button" class="btn btn-secondary" (click)="toggleForm()">Cancel</button>
              <button type="submit" class="btn btn-primary">{{ editingId ? 'Update Product' : 'Save Product' }}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-layout { padding: 40px; max-width: 1400px; margin: 0 auto; position: relative; }
    
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
    .header h2 { margin: 0; font-size: 2rem; font-weight: 700; color: white; }
    .subtitle { color: var(--text-muted); margin: 5px 0 0 0; }
    
    .btn-primary { display: flex; align-items: center; gap: 8px; font-weight: 600; padding: 12px 24px; }
    
    /* Stats Grid */
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-bottom: 40px; }
    .stat-card { padding: 25px; display: flex; align-items: center; gap: 20px; border-radius: 16px; }
    .stat-icon { width: 60px; height: 60px; border-radius: 12px; display: flex; align-items: center; justify-content: center; color: white; }
    .bg-blue { background: linear-gradient(135deg, #3b82f6, #2563eb); box-shadow: 0 4px 15px rgba(59,130,246,0.3); }
    .bg-purple { background: linear-gradient(135deg, #a855f7, #7e22ce); box-shadow: 0 4px 15px rgba(168,85,247,0.3); }
    .bg-green { background: linear-gradient(135deg, #10b981, #059669); box-shadow: 0 4px 15px rgba(16,185,129,0.3); }
    .stat-details h3 { margin: 0; font-size: 0.9rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px; }
    .stat-value { margin: 5px 0 0 0; font-size: 1.8rem; font-weight: 800; color: white; }
    
    /* Table */
    .products-list { padding: 0; overflow: hidden; }
    .table { width: 100%; border-collapse: collapse; text-align: left; }
    .table th { background: rgba(255,255,255,0.02); color: var(--text-muted); font-weight: 600; text-transform: uppercase; font-size: 0.85rem; letter-spacing: 1px; padding: 18px 25px; border-bottom: 1px solid var(--border); }
    .table td { padding: 15px 25px; border-bottom: 1px solid var(--glass-border); vertical-align: middle; }
    .table tbody tr:hover { background: rgba(255,255,255,0.02); }
    
    .product-info-cell { display: flex; align-items: center; gap: 15px; }
    .thumb { width: 55px; height: 55px; border-radius: 10px; object-fit: cover; background: white; padding: 2px; }
    .info-text { display: flex; flex-direction: column; }
    .info-text strong { font-size: 1.05rem; color: white; }
    .id-text { font-size: 0.75rem; color: var(--text-muted); margin-top: 4px; font-family: monospace; }
    
    .badge { background: rgba(99,102,241,0.15); color: #818cf8; padding: 6px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: 600; text-transform: uppercase; border: 1px solid rgba(99,102,241,0.3); }
    .price-cell { font-weight: 700; font-size: 1.1rem; color: white; }
    
    .action-buttons { display: flex; gap: 10px; }
    .icon-btn { background: rgba(255,255,255,0.05); border: 1px solid var(--border); color: var(--text-muted); width: 36px; height: 36px; border-radius: 8px; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; }
    .icon-btn:hover { transform: translateY(-2px); }
    .btn-edit:hover { background: #3b82f6; color: white; border-color: #3b82f6; }
    .btn-delete:hover { background: #ef4444; color: white; border-color: #ef4444; }
    
    .empty-state { padding: 50px !important; color: var(--text-muted); font-size: 1.1rem; }
    
    /* Slide-out Form Overlay */
    .form-overlay { position: fixed; top: 0; right: -100%; width: 100%; height: 100vh; background: rgba(15,23,42,0.5); backdrop-filter: blur(5px); z-index: 2000; transition: right 0.4s cubic-bezier(0.4, 0, 0.2, 1); display: flex; justify-content: flex-end; }
    .form-overlay.active { right: 0; }
    
    .form-panel { width: 100%; max-width: 500px; height: 100%; border-radius: 0; border-left: 1px solid var(--border); display: flex; flex-direction: column; background: var(--bg-dark); }
    .form-header { padding: 25px 30px; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
    .form-header h3 { margin: 0; font-size: 1.5rem; color: white; }
    .close-btn { background: transparent; border: none; color: var(--text-muted); font-size: 1.5rem; cursor: pointer; transition: color 0.2s; }
    .close-btn:hover { color: white; }
    
    .admin-form { padding: 30px; overflow-y: auto; flex-grow: 1; }
    .form-group { margin-bottom: 25px; }
    .form-group label { display: block; margin-bottom: 8px; color: #cbd5e1; font-weight: 500; font-size: 0.95rem; }
    
    .file-upload { position: relative; width: 100%; height: 50px; }
    .file-input { position: absolute; top: 0; left: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; z-index: 2; }
    .file-dummy { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(255,255,255,0.05); border: 1px dashed rgba(255,255,255,0.3); border-radius: 8px; display: flex; align-items: center; padding: 0 15px; color: var(--text-muted); z-index: 1; transition: border-color 0.2s; }
    .file-input:hover + .file-dummy { border-color: var(--primary); color: white; }
    
    .form-actions { display: flex; gap: 15px; margin-top: 40px; }
    .form-actions .btn { flex: 1; padding: 15px; font-size: 1.05rem; }
    .btn-secondary { background: rgba(255,255,255,0.1); color: white; }
    .btn-secondary:hover { background: rgba(255,255,255,0.15); }
  `]
})
export class AdminDashboardComponent implements OnInit {
  products: any[] = [];
  showForm = false;
  editingId: string | null = null;
  currentProduct: any = {};
  selectedFile: File | null = null;

  constructor(private productService: ProductService) { }

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe((res: any) => this.products = res);
  }

  get categoriesCount() {
    return new Set(this.products.map(p => p.category)).size;
  }

  get averagePrice() {
    if (this.products.length === 0) return 0;
    const total = this.products.reduce((acc, p) => acc + p.price, 0);
    return total / this.products.length;
  }

  toggleForm() {
    this.showForm = !this.showForm;
    if (!this.showForm) this.resetForm();
  }

  onFileSelected(event: any) {
    if (event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
    }
  }

  editProduct(product: any) {
    this.currentProduct = { ...product };
    this.editingId = product.id;
    this.showForm = true;
  }

  deleteProduct(id: string) {
    if (confirm('Are you sure you want to permanently delete this product?')) {
      this.productService.deleteProduct(id).subscribe(() => this.loadProducts());
    }
  }

  onSubmit() {
    if (this.editingId) {
      this.productService.updateProduct(this.editingId, this.currentProduct).subscribe(() => {
        this.loadProducts();
        this.toggleForm();
      });
    } else {
      if (this.selectedFile) {
        const formData = new FormData();
        formData.append('name', this.currentProduct.name);
        formData.append('description', this.currentProduct.description);
        formData.append('price', this.currentProduct.price);
        formData.append('category', this.currentProduct.category);
        formData.append('image', this.selectedFile);

        this.productService.addProductWithImage(formData).subscribe(() => {
          this.loadProducts();
          this.toggleForm();
        });
      } else {
        this.productService.addProduct(this.currentProduct).subscribe(() => {
          this.loadProducts();
          this.toggleForm();
        });
      }
    }
  }

  resetForm() {
    this.currentProduct = {};
    this.editingId = null;
    this.selectedFile = null;
  }
}
