import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AlertController, ToastController } from '@ionic/angular/standalone';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonList,
  IonListHeader,
  IonItem,
  IonLabel,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonIcon,
  IonNote,
} from '@ionic/angular/standalone';
import { DetallesPedidoService } from '../../services/detalles-pedido';
import { PedidoService } from '../../services/pedido';
import { ProductoService } from '../../services/producto';
import { DetallePedido } from '../../models/detallesPedido';
import { Pedido } from '../../models/pedido';
import { Producto } from '../../models/productos';

@Component({
  selector: 'app-detalles-pedido',
  templateUrl: './detalles-pedido.page.html',
  imports: [
    ReactiveFormsModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonList,
    IonListHeader,
    IonItem,
    IonLabel,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonIcon,
    IonNote,
  ],
})
export class DetallesPedidoPage implements OnInit {
  private fb = inject(FormBuilder);
  private srv = inject(DetallesPedidoService);
  private pedidoSrv = inject(PedidoService);
  private productoSrv = inject(ProductoService);
  private toast = inject(ToastController);
  private alertCtrl = inject(AlertController);

  detalles: DetallePedido[] = [];
  pedidos: Pedido[] = [];
  productos: Producto[] = [];
  editando = false;

  form = this.fb.group({
    detalleId: [0],
    pedidoId: [null as number | null, [Validators.required]],
    productoId: ['', [Validators.required]],
    cantidad: [1, [Validators.required, Validators.min(1)]],
    precioUnitario: [0, [Validators.required, Validators.min(0)]],
    descuento: [0, [Validators.min(0)]],
  });

  ngOnInit() {
    this.listar();
    this.cargarPedidos();
    this.cargarProductos();
  }

  cargarPedidos() {
    this.pedidoSrv.listar().subscribe({
      next: (resp) => (this.pedidos = resp?.valorRetorno ?? []),
    });
  }

  cargarProductos() {
    this.productoSrv.listar().subscribe({
      next: (resp) => (this.productos = resp?.valorRetorno ?? []),
    });
  }

  nombreProducto(id: string): string {
    return this.productos.find((p) => p.productoId === id)?.nombre ?? id;
  }

  listar() {
    this.srv.listar().subscribe({
      next: (resp) => (this.detalles = resp?.valorRetorno ?? []),
      error: () => this.mensaje('Error al cargar detalles', 'danger'),
    });
  }

  editar(d: DetallePedido) {
    this.editando = true;
    this.form.patchValue(d);
  }

  limpiar() {
    this.editando = false;
    this.form.reset({
      detalleId: 0,
      pedidoId: null,
      productoId: '',
      cantidad: 1,
      precioUnitario: 0,
      descuento: 0,
    });
  }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const obj = this.form.value as DetallePedido;
    const peticion = this.editando ? this.srv.modificar(obj) : this.srv.insertar(obj);
    peticion.subscribe({
      next: (resp) => {
        if (resp?.blnError) {
          this.mensaje(resp.strMensajeRespuesta || 'No se pudo guardar', 'danger');
          return;
        }
        this.mensaje(this.editando ? 'Detalle modificado' : 'Detalle creado', 'success');
        this.limpiar();
        this.listar();
      },
      error: () => this.mensaje('Error al guardar', 'danger'),
    });
  }

  async confirmarEliminar(d: DetallePedido) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: `¿Eliminar el detalle #${d.detalleId}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => this.eliminar(d) },
      ],
    });
    await alert.present();
  }

  eliminar(d: DetallePedido) {
    this.srv.eliminar(d).subscribe({
      next: (resp) => {
        if (resp?.blnError) {
          this.mensaje(resp.strMensajeRespuesta || 'No se pudo eliminar', 'danger');
          return;
        }
        this.mensaje('Detalle eliminado', 'success');
        this.listar();
      },
      error: () => this.mensaje('Error al eliminar', 'danger'),
    });
  }

  private async mensaje(texto: string, color: 'success' | 'danger') {
    const m = await this.toast.create({ message: texto, duration: 2000, color });
    await m.present();
  }
}
