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
  IonButton,
  IonIcon,
  IonNote,
} from '@ionic/angular/standalone';
import { TipoCedulaService } from '../../services/tipo-cedula';
import { TipoCedula } from '../../models/tipoCedula';

@Component({
  selector: 'app-tipos-cedula',
  templateUrl: './tipos-cedula.page.html',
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
    IonButton,
    IonIcon,
    IonNote,
  ],
})
export class TiposCedulaPage implements OnInit {
  private fb = inject(FormBuilder);
  private srv = inject(TipoCedulaService);
  private toast = inject(ToastController);
  private alertCtrl = inject(AlertController);

  tipos: TipoCedula[] = [];
  editando = false;

  form = this.fb.group({
    tipoCedulaId: [0],
    descripcion: ['', [Validators.required, Validators.maxLength(100)]],
  });

  ngOnInit() {
    this.listar();
  }

  listar() {
    this.srv.listar().subscribe({
      next: (resp) => (this.tipos = resp?.valorRetorno ?? []),
      error: () => this.mensaje('Error al cargar tipos de cédula', 'danger'),
    });
  }

  editar(t: TipoCedula) {
    this.editando = true;
    this.form.patchValue(t);
  }

  limpiar() {
    this.editando = false;
    this.form.reset({ tipoCedulaId: 0, descripcion: '' });
  }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const obj = this.form.value as TipoCedula;
    const peticion = this.editando ? this.srv.modificar(obj) : this.srv.insertar(obj);
    peticion.subscribe({
      next: (resp) => {
        if (resp?.blnError) {
          this.mensaje(resp.strMensajeRespuesta || 'No se pudo guardar', 'danger');
          return;
        }
        this.mensaje(this.editando ? 'Tipo de cédula modificado' : 'Tipo de cédula creado', 'success');
        this.limpiar();
        this.listar();
      },
      error: () => this.mensaje('Error al guardar', 'danger'),
    });
  }

  async confirmarEliminar(t: TipoCedula) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: `¿Eliminar el tipo de cédula "${t.descripcion}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => this.eliminar(t) },
      ],
    });
    await alert.present();
  }

  eliminar(t: TipoCedula) {
    this.srv.eliminar(t).subscribe({
      next: (resp) => {
        if (resp?.blnError) {
          this.mensaje(resp.strMensajeRespuesta || 'No se pudo eliminar', 'danger');
          return;
        }
        this.mensaje('Tipo de cédula eliminado', 'success');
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
