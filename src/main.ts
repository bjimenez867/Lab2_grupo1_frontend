import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { provideHttpClient } from '@angular/common/http';
import { addIcons } from 'ionicons';
import {
  pricetagsOutline,
  cardOutline,
  peopleOutline,
  cubeOutline,
  cartOutline,
  listOutline,
  addOutline,
  createOutline,
  trashOutline,
  saveOutline,
  refreshOutline,
  closeOutline,
} from 'ionicons/icons';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

addIcons({
  'pricetags-outline': pricetagsOutline,
  'card-outline': cardOutline,
  'people-outline': peopleOutline,
  'cube-outline': cubeOutline,
  'cart-outline': cartOutline,
  'list-outline': listOutline,
  'add-outline': addOutline,
  'create-outline': createOutline,
  'trash-outline': trashOutline,
  'save-outline': saveOutline,
  'refresh-outline': refreshOutline,
  'close-outline': closeOutline,
});

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideHttpClient(),
  ],
});
