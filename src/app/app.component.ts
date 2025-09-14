import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SidebarComponent } from './ui/sidebar/sidebar.component';
import { BottombarComponent } from './ui/bottombar/bottombar.component';
import { MyridesComponent } from "./components/myrides/myrides.component";
import { SelectAutoComponent } from './components/select-auto/select-auto.component';
import { SearchLocationComponent } from './components/search-location/search-location.component';
import { VirtualRouterService } from './services/virtual-router.service';
import { CommonModule } from '@angular/common';
import { ServiceComponent } from './components/service/service.component';
import { HeaderComponent } from './ui/header/header.component';
import { XhoraComponent } from './components/xhora/xhora.component';
import { XhoradetailComponent } from './components/xhoradetail/xhoradetail.component';
import { ResumenComponent } from './components/resumen/resumen.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HomeComponent,
    SidebarComponent,
    BottombarComponent, MyridesComponent,
    SelectAutoComponent,
    SearchLocationComponent,
    ServiceComponent,
    HeaderComponent,
    XhoraComponent,
    XhoradetailComponent,
    ResumenComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'taxi1';

  constructor(
    public virtual: VirtualRouterService
  ){}
}
