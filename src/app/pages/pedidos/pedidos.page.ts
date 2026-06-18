import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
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
import { PedidoService } from '../../services/pedido';
import { ClienteService } from '../../services/cliente';
import { Pedido } from '../../models/pedido';
import { Cliente } from '../../models/cliente';

@Component({
  selector: 'app-pedidos',
  templateUrl: './pedidos.page.html',
  imports: [
    DatePipe,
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
export class PedidosPage implements OnInit {
  private fb = inject(FormBuilder);
  private srv = inject(PedidoService);
  private clienteSrv = inject(ClienteService);
  private toast = inject(ToastController);
  private alertCtrl = inject(AlertController);

  pedidos: Pedido[] = [];
  clientes: Cliente[] = [];
  editando = false;

  form = this.fb.group({
    pedidoId: [0],
    clienteId: [null as number | null, [Validators.required]],
    fechaPedido: [new Date().toISOString().substring(0, 10), [Validators.required]],
    moneda: ['CRC', [Validators.required]],
    total: [0, [Validators.min(0)]],
  });

  ngOnInit() {
    this.listar();
    this.cargarClientes();
  }

  cargarClientes() {
    this.clienteSrv.listar().subscribe({
      next: (resp) => (this.clientes = resp?.valorRetorno ?? []),
    });
  }

  listar() {
    this.srv.listar().subscribe({
      next: (resp) => (this.pedidos = resp?.valorRetorno ?? []),
      error: () => this.mensaje('Error al cargar pedidos', 'danger'),
    });
  }

  nombreCliente(id: number): string {
    return this.clientes.find((c) => c.clienteId === id)?.nombre ?? `Cliente ${id}`;
  }

  editar(p: Pedido) {
    this.editando = true;
    this.form.patchValue({ ...p, fechaPedido: (p.fechaPedido ?? '').substring(0, 10) });
  }

  limpiar() {
    this.editando = false;
    this.form.reset({
      pedidoId: 0,
      clienteId: null,
      fechaPedido: new Date().toISOString().substring(0, 10),
      moneda: 'CRC',
      total: 0,
    });
  }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const obj = this.form.value as Pedido;
    const peticion = this.editando ? this.srv.modificar(obj) : this.srv.insertar(obj);
    peticion.subscribe({
      next: (resp) => {
        if (resp?.blnError) {
          this.mensaje(resp.strMensajeRespuesta || 'No se pudo guardar', 'danger');
          return;
        }
        this.mensaje(this.editando ? 'Pedido modificado' : 'Pedido creado', 'success');
        this.limpiar();
        this.listar();
      },
      error: () => this.mensaje('Error al guardar', 'danger'),
    });
  }

  async confirmarEliminar(p: Pedido) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: `¿Eliminar el pedido #${p.pedidoId}?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => this.eliminar(p) },
      ],
    });
    await alert.present();
  }

  eliminar(p: Pedido) {
    this.srv.eliminar(p).subscribe({
      next: (resp) => {
        if (resp?.blnError) {
          this.mensaje(resp.strMensajeRespuesta || 'No se pudo eliminar', 'danger');
          return;
        }
        this.mensaje('Pedido eliminado', 'success');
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
