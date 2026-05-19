import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import {
  Cliente,
  Producto,
  Venta,
  VentaCreatePayload,
  VentaItem
} from '../models/ventas.models';

@Injectable({
  providedIn: 'root'
})
export class VentasService {
  private nextVentaId = 1;

  private clientes: Cliente[] = [
    { id: 1, name: 'Ana Torres', email: 'ana.torres@mail.com' },
    { id: 2, name: 'Luis Paredes', email: 'luis.paredes@mail.com' },
    { id: 3, name: 'Marcos Rojas', email: 'marcos.rojas@mail.com' }
  ];

  private productos: Producto[] = [
    { id: 101, name: 'Curso Angular', price: 120, stock: 18 },
    { id: 102, name: 'Curso Node.js', price: 95, stock: 12 },
    { id: 103, name: 'Curso UX', price: 80, stock: 9 },
    { id: 104, name: 'Curso Python', price: 110, stock: 14 }
  ];

  private ventas: Venta[] = [];

  getClientes(): Observable<Cliente[]> {
    return of(this.clientes);
  }

  getProductos(): Observable<Producto[]> {
    return of(this.productos);
  }

  listVentas(): Observable<Venta[]> {
    return of(this.ventas);
  }

  createVenta(payload: VentaCreatePayload): Observable<Venta> {
    const cliente = this.clientes.find(c => c.id === Number(payload.clientId));
    if (!cliente) {
      throw new Error('Cliente no encontrado');
    }

    const items: VentaItem[] = payload.items.map(item => {
      const product = this.productos.find(p => p.id === Number(item.productId));
      if (!product) {
        throw new Error('Producto no encontrado');
      }
      return {
        productId: product.id,
        productName: product.name,
        quantity: item.quantity,
        price: product.price,
        subtotal: product.price * item.quantity
      };
    });

    const total = items.reduce((acc, item) => acc + item.subtotal, 0);
    const venta: Venta = {
      id: this.nextVentaId++,
      clientId: cliente.id,
      clientName: cliente.name,
      date: new Date().toISOString(),
      items,
      total,
      itemsCount: items.reduce((acc, item) => acc + item.quantity, 0)
    };

    this.ventas = [venta, ...this.ventas];
    return of(venta);
  }
}
