import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonIcon,
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  imports: [
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonIcon,
  ],
})
export class HomePage {
  opciones = [
    { titulo: 'Categorías', ruta: '/categorias', icono: 'pricetags-outline' },
    { titulo: 'Tipos de Cédula', ruta: '/tipos-cedula', icono: 'card-outline' },
    { titulo: 'Clientes', ruta: '/clientes', icono: 'people-outline' },
    { titulo: 'Productos', ruta: '/productos', icono: 'cube-outline' },
    { titulo: 'Pedidos', ruta: '/pedidos', icono: 'cart-outline' },
    { titulo: 'Detalles de Pedido', ruta: '/detalles-pedido', icono: 'list-outline' },
  ];
}
