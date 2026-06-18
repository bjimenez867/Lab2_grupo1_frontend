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
  IonToggle,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonIcon,
  IonNote,
} from '@ionic/angular/standalone';
import { ClienteService } from '../../services/cliente';
import { TipoCedulaService } from '../../services/tipo-cedula';
import { Cliente } from '../../models/cliente';
import { TipoCedula } from '../../models/tipoCedula';

@Component({
  selector: 'app-clientes',
  templateUrl: './clientes.page.html',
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
    IonToggle,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonIcon,
    IonNote,
  ],
})
export class ClientesPage implements OnInit {
  private fb = inject(FormBuilder);
  private srv = inject(ClienteService);
  private tipoSrv = inject(TipoCedulaService);
  private toast = inject(ToastController);
  private alertCtrl = inject(AlertController);

  clientes: Cliente[] = [];
  tipos: TipoCedula[] = [];
  editando = false;

  form = this.fb.group({
    clienteId: [0],
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    email: ['', [Validators.email]],
    telefono: [''],
    tipoCedula: [null as number | null, [Validators.required]],
    activo: [true],
  });

  ngOnInit() {
    this.listar();
    this.cargarTipos();
  }

  cargarTipos() {
    this.tipoSrv.listar().subscribe({
      next: (resp) => (this.tipos = resp?.valorRetorno ?? []),
    });
  }

  listar() {
    this.srv.listar().subscribe({
      next: (resp) => (this.clientes = resp?.valorRetorno ?? []),
      error: () => this.mensaje('Error al cargar clientes', 'danger'),
    });
  }

  descripcionTipo(id: number): string {
    return this.tipos.find((t) => t.tipoCedulaId === id)?.descripcion ?? `Tipo ${id}`;
  }

  editar(c: Cliente) {
    this.editando = true;
    this.form.patchValue(c);
  }

  limpiar() {
    this.editando = false;
    this.form.reset({ clienteId: 0, nombre: '', email: '', telefono: '', tipoCedula: null, activo: true });
  }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const obj = this.form.value as Cliente;
    const peticion = this.editando ? this.srv.modificar(obj) : this.srv.insertar(obj);
    peticion.subscribe({
      next: (resp) => {
        if (resp?.blnError) {
          this.mensaje(resp.strMensajeRespuesta || 'No se pudo guardar', 'danger');
          return;
        }
        this.mensaje(this.editando ? 'Cliente modificado' : 'Cliente creado', 'success');
        this.limpiar();
        this.listar();
      },
      error: () => this.mensaje('Error al guardar', 'danger'),
    });
  }

  async confirmarEliminar(c: Cliente) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: `¿Eliminar al cliente "${c.nombre}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => this.eliminar(c) },
      ],
    });
    await alert.present();
  }

  eliminar(c: Cliente) {
    this.srv.eliminar(c).subscribe({
      next: (resp) => {
        if (resp?.blnError) {
          this.mensaje(resp.strMensajeRespuesta || 'No se pudo eliminar', 'danger');
          return;
        }
        this.mensaje('Cliente eliminado', 'success');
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
