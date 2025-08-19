import { BrowserModule } from '@angular/platform-browser';
import { NgModule, APP_INITIALIZER } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BaseService } from './Shared/Service/base.service';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslatePipe } from './translate.pipe';
import { TranslateService } from './translate.service';
import { LocationStrategy, HashLocationStrategy } from '@angular/common';
import { AdvertisementComponent } from './content/advertisement/advertisement.component';
import { SideBarComponent } from './content/side-bar/side-bar.component';
import { AdvertisementPopupComponent } from './content/advertisement-popup/advertisement-popup.component';


export function setupTranslateFactory(
  service: TranslateService): Function {
  return () => service.use('hi');
}

@NgModule({
  declarations: [
    AppComponent,
    TranslatePipe,
    AdvertisementComponent,
    SideBarComponent,
    AdvertisementPopupComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [BaseService, TranslateService,
    {
      provide: APP_INITIALIZER,
      useFactory: setupTranslateFactory,
      deps: [
        TranslateService
      ],
      multi: true
    },{ provide: LocationStrategy, useClass: HashLocationStrategy }],
  bootstrap: [AppComponent]
})
export class AppModule { 
  public currlanguage = "hi"
}
