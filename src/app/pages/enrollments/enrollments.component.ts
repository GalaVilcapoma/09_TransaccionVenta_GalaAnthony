import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  Cliente,
  Producto,
  Venta,
  VentaCreatePayload
} from '../../models/ventas.models';
import { VentasService } from '../../services/ventas.service';

@Component({
  selector: 'app-enrollments',
  standalone: false,
  styleUrl: './enrollments.component.css',

  templateUrl: './enrollments.component.html'
})
export class EnrollmentsComponent implements OnInit {
  clientes: Cliente[] = [];
  productos: Producto[] = [];
  ventas: Venta[] = [];
  submitted = false;
  successMessage = '';
  errorMessage = '';
  ventaForm: FormGroup;

  constructor(private service: VentasService, private formBuilder: FormBuilder) {
    this.ventaForm = this.formBuilder.group({
      clientId: [null, [Validators.required]],
      items: this.formBuilder.array([])
    });
  }

  ngOnInit() {
    this.loadData();
    this.addItem();
  }

  get itemsArray(): FormArray {
    return this.ventaForm.get('items') as FormArray;
  }

  get totalGeneral(): number {
    return this.itemsArray.controls.reduce((acc, control, index) => {
      return acc + this.getSubtotal(index);
    }, 0);
  }

  loadData() {
    this.service.getClientes().subscribe(data => (this.clientes = data));
    this.service.getProductos().subscribe(data => (this.productos = data));
    this.refreshVentas();
  }

  refreshVentas() {
    this.service.listVentas().subscribe(data => (this.ventas = data));
  }

  addItem() {
    const itemGroup = this.formBuilder.group({
      productId: [null, [Validators.required]],
      quantity: [1, [Validators.required, Validators.min(1)]]
    });
    this.itemsArray.push(itemGroup);
  }

  removeItem(index: number) {
    if (this.itemsArray.length === 1) {
      return;
    }
    this.itemsArray.removeAt(index);
  }

  onProductChange(index: number) {
    const itemGroup = this.itemsArray.at(index) as FormGroup;
    if (itemGroup.get('quantity')?.value == null) {
      itemGroup.get('quantity')?.setValue(1);
    }
    this.validateStock();
  }

  onQuantityChange() {
    this.validateStock();
  }

  save() {
    this.submitted = true;
    this.successMessage = '';
    this.errorMessage = '';
    if (this.ventaForm.invalid || this.itemsArray.length === 0 || !this.validateStock()) {
      this.ventaForm.markAllAsTouched();
      const errors = { ...(this.ventaForm.errors ?? {}) };
      if (this.itemsArray.length === 0) {
        errors['noItems'] = true;
      } else {
        delete errors['noItems'];
      }
      this.ventaForm.setErrors(Object.keys(errors).length > 0 ? errors : null);
      this.errorMessage = 'Revisa los campos obligatorios y el stock antes de registrar.';
      return;
    }

    const payload: VentaCreatePayload = {
      clientId: Number(this.ventaForm.get('clientId')?.value),
      items: this.itemsArray.controls.map(control => ({
        productId: Number(control.get('productId')?.value),
        quantity: Number(control.get('quantity')?.value)
      }))
    };

    this.service.createVenta(payload).subscribe(() => {
      this.successMessage = 'Venta registrada correctamente.';
      this.afterSave();
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.ventaForm.get(controlName);
    return !!control && control.invalid && (control.touched || this.submitted);
  }

  isItemInvalid(index: number, controlName: string): boolean {
    const control = this.itemsArray.at(index).get(controlName);
    return !!control && control.invalid && (control.touched || this.submitted);
  }

  hasStockError(index: number): boolean {
    const control = this.itemsArray.at(index).get('quantity');
    return !!control && control.hasError('stock') && (control.touched || this.submitted);
  }

  getPrice(index: number): number {
    const productId = this.itemsArray.at(index).get('productId')?.value;
    const product = this.getProductById(productId);
    return product ? product.price : 0;
  }

  getStock(index: number): number {
    const productId = this.itemsArray.at(index).get('productId')?.value;
    const product = this.getProductById(productId);
    return product ? product.stock : 0;
  }

  getSubtotal(index: number): number {
    const qty = Number(this.itemsArray.at(index).get('quantity')?.value || 0);
    return this.getPrice(index) * qty;
  }

  trackByIndex(index: number): number {
    return index;
  }

  private validateStock(): boolean {
    let isValid = true;
    this.itemsArray.controls.forEach(control => {
      const productId = control.get('productId')?.value;
      const quantity = Number(control.get('quantity')?.value || 0);
      const product = this.getProductById(productId);
      if (!product) {
        return;
      }
      if (quantity > product.stock) {
        control.get('quantity')?.setErrors({ stock: true });
        isValid = false;
      } else if (control.get('quantity')?.hasError('stock')) {
        const errors = { ...(control.get('quantity')?.errors ?? {}) };
        delete errors['stock'];
        const hasErrors = Object.keys(errors).length > 0;
        control.get('quantity')?.setErrors(hasErrors ? errors : null);
      }
    });
    return isValid;
  }

  private getProductById(productId: number | null): Producto | undefined {
    if (productId == null) {
      return undefined;
    }
    return this.productos.find(p => p.id === Number(productId));
  }

  private afterSave() {
    this.submitted = false;
    this.ventaForm.reset();
    this.itemsArray.clear();
    this.addItem();
    this.refreshVentas();
  }
}
