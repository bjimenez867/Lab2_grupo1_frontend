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
import { ProductoService } from '../../services/producto';
import { CategoriaService } from '../../services/categoria';
import { Producto } from '../../models/productos';
import { Categoria } from '../../models/categoria';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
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
export class ProductosPage implements OnInit {
  private fb = inject(FormBuilder);
  private srv = inject(ProductoService);
  private categoriaSrv = inject(CategoriaService);
  private toast = inject(ToastController);
  private alertCtrl = inject(AlertController);

  productos: Producto[] = [];
  categorias: Categoria[] = [];
  editando = false;

  form = this.fb.group({
    productoId: ['', [Validators.required]],
    nombre: ['', [Validators.required, Validators.maxLength(100)]],
    precio: [0, [Validators.required, Validators.min(0)]],
    stock: [0, [Validators.required, Validators.min(0)]],
    categoriaId: [null as number | null, [Validators.required]],
    activo: [true],
  });

  ngOnInit() {
    this.listar();
    this.cargarCategorias();
  }

  cargarCategorias() {
    this.categoriaSrv.listar().subscribe({
      next: (resp) => (this.categorias = resp?.valorRetorno ?? []),
    });
  }

  listar() {
    this.srv.listar().subscribe({
      next: (resp) => (this.productos = resp?.valorRetorno ?? []),
      error: () => this.mensaje('Error al cargar productos', 'danger'),
    });
  }

  nombreCategoria(id: number): string {
    return this.categorias.find((c) => c.categoriaId === id)?.nombreCategoria ?? `Categoría ${id}`;
  }

  editar(p: Producto) {
    this.editando = true;
    this.form.patchValue(p);
    this.form.controls.productoId.disable();
  }

  limpiar() {
    this.editando = false;
    this.form.controls.productoId.enable();
    this.form.reset({ productoId: '', nombre: '', precio: 0, stock: 0, categoriaId: null, activo: true });
  }

  guardar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const obj = this.form.getRawValue() as Producto;
    const peticion = this.editando ? this.srv.modificar(obj) : this.srv.insertar(obj);
    peticion.subscribe({
      next: (resp) => {
        if (resp?.blnError) {
          this.mensaje(resp.strMensajeRespuesta || 'No se pudo guardar', 'danger');
          return;
        }
        this.mensaje(this.editando ? 'Producto modificado' : 'Producto creado', 'success');
        this.limpiar();
        this.listar();
      },
      error: () => this.mensaje('Error al guardar', 'danger'),
    });
  }

  async confirmarEliminar(p: Producto) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: `¿Eliminar el producto "${p.nombre}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Eliminar', role: 'destructive', handler: () => this.eliminar(p) },
      ],
    });
    await alert.present();
  }

  eliminar(p: Producto) {
    this.srv.eliminar(p).subscribe({
      next: (resp) => {
        if (resp?.blnError) {
          this.mensaje(resp.strMensajeRespuesta || 'No se pudo eliminar', 'danger');
          return;
        }
        this.mensaje('Producto eliminado', 'success');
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
