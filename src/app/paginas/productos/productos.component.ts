// Importa CommonModule que proporciona directivas comunes como *ngIf y *ngFor
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { CarritoService } from '../../servicios/carrito.service';
import { Producto } from '../../modelos/producto.model';
import { FavoritosService } from '../../servicios/favoritos.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})

export class ProductosComponent {
  textoFiltroActual: string = '';

  Productos: Producto[] = [
    { id: 1, nombre: 'Hamburguesa doble carne', descripcion: '', precio: 14800, imagen:'/hamburguesadoblecarne.jpg', disponibilidad: true, categoria: 'hamburguesas' },
    { id: 2, nombre: 'Desayuno', descripcion: '', precio: 8300, imagen:'/Desayuno.webp', disponibilidad: true, categoria: 'desayunos' },
    { id: 3, nombre: 'Pizza muzzarella', descripcion: '', precio: 6700, imagen:'/Pizzamuzzarella.jpg', disponibilidad: true, categoria: 'pizzas' },
    { id: 4, nombre: 'Panchos', descripcion: '', precio: 4000, imagen:'/panchos.jpg', disponibilidad: true, categoria: 'panchos' },
    { id: 5, nombre: 'Lomos', descripcion: '', precio: 13000, imagen:'/Lomo.jpg', disponibilidad: true, categoria: 'lomos' },
    { id: 6, nombre: 'Postre', descripcion: '', precio: 9200, imagen:'/Postre.jpg', disponibilidad: true, categoria: 'postres' },
    { id: 7, nombre: 'Milanesa', descripcion: '', precio: 2100, imagen:'/milanesa.webp', disponibilidad: true, categoria: 'milanesas' },
    { id: 8, nombre: 'Hamburguesa con huevo', descripcion: '', precio: 11300, imagen:'/Hamburguesaconhuevo.jpg', disponibilidad: true, categoria: 'hamburguesas' },
    { id: 9, nombre: 'Pancho+Coca', descripcion: '', precio: 7500, imagen:'/panchomascoca.jpg', disponibilidad: true, categoria: 'panchos' },
    { id: 10, nombre: 'Merienda', descripcion: '', precio: 8300, imagen:'/merienda.jpg', disponibilidad: true, categoria: 'desayunos' },
    { id: 11, nombre: 'Milanesa con pure', descripcion: '', precio: 5500, imagen:'/Milanesaconpure.jpg', disponibilidad: true, categoria: 'milanesas' },
    { id: 12, nombre: 'Pizza calabresa', descripcion: '', precio: 8000, imagen:'/pizzacalabresa.webp', disponibilidad: true, categoria: 'pizzas' },
  ];

  ProductosFiltrados: Producto[] = [...this.Productos];

  constructor(
    private CarritoService: CarritoService,
    private FavoritosService: FavoritosService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Escucha la categoría en la URL
    this.route.params.subscribe(params => {
      const categoria = params['categoria'];
      if (categoria) {
        this.filtrarPorCategoria(categoria);
      } else {
        this.ProductosFiltrados = [...this.Productos];
      }
    });
  }

  // FILTRO AUTOMÁTICO POR CATEGORÍA
  filtrarPorCategoria(categoria: string) {
    categoria = categoria.toLowerCase();

    if (categoria === 'hamburguesas') {
      this.ProductosFiltrados = this.Productos.filter(p =>
        p.nombre.toLowerCase().includes('hamburgues')
      );
    }

    else if (categoria === 'milanesas') {
      this.ProductosFiltrados = this.Productos.filter(p =>
        p.nombre.toLowerCase().includes('milanesa')
      );
    }

    else if (categoria === 'lomos') {
      this.ProductosFiltrados = this.Productos.filter(p =>
        p.nombre.toLowerCase().includes('lomo')
      );
    }

    else if (categoria === 'panchos') {
      this.ProductosFiltrados = this.Productos.filter(p =>
        p.nombre.toLowerCase().includes('pancho')
      );
    }

    else if (categoria === 'pizzas') {
      this.ProductosFiltrados = this.Productos.filter(p =>
        p.nombre.toLowerCase().includes('pizza')
      );
    }

    else if (categoria === 'postres') {
      this.ProductosFiltrados = this.Productos.filter(p =>
        p.nombre.toLowerCase().includes('postre')
      );
    }

    else if (categoria === 'desayunos') {
      this.ProductosFiltrados = this.Productos.filter(p =>
        p.nombre.toLowerCase().includes('desayuno') ||
        p.nombre.toLowerCase().includes('merienda')
      );
    }

    else {
      this.ProductosFiltrados = [...this.Productos];
    }
  }

  buscar() {
    const filtro = this.textoFiltroActual.toLowerCase().trim();
    if (!filtro) {
      this.ProductosFiltrados = [...this.Productos];
    } else {
      this.ProductosFiltrados = this.Productos.filter(p =>
        p.nombre.toLowerCase().includes(filtro) ||
        p.descripcion.toLowerCase().includes(filtro)
      );
    }
  }

  agregar(producto: Producto) {
    this.CarritoService.agregarAlCarrito(producto);
    alert('Producto agregado al carrito');
  }

  agregarAFavoritos(producto: Producto) {
    this.FavoritosService.agregarAFavoritos(producto);
    alert('Producto agregado a favoritos');
  }

  limpiarFiltro() {
    this.textoFiltroActual = '';
    this.buscar();
  }
}
