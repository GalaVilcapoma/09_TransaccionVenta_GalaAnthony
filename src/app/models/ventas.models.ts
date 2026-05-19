export interface Cliente {
  id: number;
  name: string;
  email?: string;
}

export interface Producto {
  id: number;
  name: string;
  price: number;
  stock: number;
}

export interface VentaItem {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface Venta {
  id: number;
  clientId: number;
  clientName: string;
  date: string;
  items: VentaItem[];
  total: number;
  itemsCount: number;
}

export interface VentaCreateItem {
  productId: number;
  quantity: number;
}

export interface VentaCreatePayload {
  clientId: number;
  items: VentaCreateItem[];
}
