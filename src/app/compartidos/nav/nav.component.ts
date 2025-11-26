import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CarritoService } from '../../servicios/carrito.service';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css'],
})
export class NavComponent implements OnInit {

  cantidadProductos: number = 0;
  menuAbierto: boolean = false;

  constructor(
    private carritoService: CarritoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.carritoService.carrito$.subscribe(productos => {
      this.cantidadProductos = productos.reduce(
        (total, item) => total + item.cantidad, 0
      );
    });
  }

  toggleMenu() {
    this.menuAbierto = !this.menuAbierto;
  }

 irA(ruta: string) {
    this.router.navigate([ruta]);
    }
}