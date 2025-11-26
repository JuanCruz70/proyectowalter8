import { Injectable } from '@angular/core';
import { Producto } from '../modelos/producto.model';

@Injectable({
  providedIn: 'root'
})
export class ProductosService {

  private productos: Producto[] = [
    {
      id: 1,
      nombre: 'Milanesa con fritas',
      descripcion: 'Milanesa de carne con papas fritas',
      precio: 3500,
      imagen: 'assets/mila.jpg',
      disponibilidad: true,
      categoria: 'milanesas'
    },
    {
      id: 2,
      nombre: 'Hamburguesa completa',
      descripcion: 'Hamburguesa con queso, jamón y huevo',
      precio: 2800,
      imagen: 'assets/hambu.jpg',
      disponibilidad: true,
      categoria: 'hamburguesas'
    },
    {
      id: 3,
      nombre: 'Pizza muzzarella',
      descripcion: 'Clásica pizza de muzza',
      precio: 4000,
      imagen: 'assets/pizza.jpg',
      disponibilidad: true,
      categoria: 'pizzas'
    }
  ];

  constructor() {}

  obtenerPorCategoria(cat: string): Producto[] {
    return this.productos.filter(
      p => p.categoria.toLowerCase() === cat.toLowerCase()
    );
  }
}
