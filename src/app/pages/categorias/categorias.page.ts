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
  IonButton,
  IonIcon,
  IonNote,
} from '@ionic/angular/standalone';
import { CategoriaService } from '../../services/categoria';
import { Categoria } from '../../models/categoria';

@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.page.html',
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
    IonButton,
    IonIcon,
    IonNote,
  ],
})
export class CategoriasPage implements OnInit {
  private fb = inject(FormBuilder);
  private srv = inject(CategoriaService);
  private toast = inject(ToastController);
  private alertCtrl = inject(AlertController);

  categorias: Categoria[] = [];
  editando = false;

  form = this.fb.group({
    categoriaId: [0],
    nombreCategoria: ['', [Validators.required, Validators.maxLength(100)]],
    activo: [true],
  });

  ngOnInit() {
    this.listar();
  }

  listar() {
    this.srv.listar().subscribe({
      next: (resp) => (this.categorias = resp?.valorRetorno ?? []),
      error: () => this.mensaje('Error al cargar categorías', 'danger'),
    });
  }

  editar(c: Categoria) {
    this.editando = true;
    this.form.patchValue(c);
  }

  limpiar() {
    this.editando = false;
    this.form.reset({ categoriaId: 0, nombreCategoria: '', activo: true });
  }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const obj = this.form.value as Categoria;
    const peticion = this.editando ? this.srv.modificar(obj) : this.srv.insertar(obj);
    peticion.subscribe({
      next: (resp) => {
        if (resp?.blnError) {
          this.mensaje(resp.strMensajeRespuesta || 'No se pudo guardar', 'danger');
          return;
        }
        this.mensaje(this.editando ? 'Categoría modificada' : 'Categoría creada', 'success');
        this.limpiar();
        this.listar();
      },
      error: () => this.mensaje('Error al guardar', 'danger'),
    });
  }

  async confirmarEliminar(c: Categoria) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: `¿Eliminar la categoría "${c.nombreCategoria}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => this.eliminar(c) },
      ],
    });
    await alert.present();
  }

  eliminar(c: Categoria) {
    this.srv.eliminar(c).subscribe({
      next: (resp) => {
        if (resp?.blnError) {
          this.mensaje(resp.strMensajeRespuesta || 'No se pudo eliminar', 'danger');
          return;
        }
        this.mensaje('Categoría eliminada', 'success');
        this.listar();
      },
      error: () => this.mensaje('Error al eliminar', 'danger'),
    });
  }

  private async mensaje(texto: string, color: 'success' | 'danger') {
    const t = await this.toast.create({ message: texto, duration: 2000, color });
    await t.present();
  }
}
