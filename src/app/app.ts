import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map, Observable, shareReplay } from 'rxjs';

import {MatSidenav, MatSidenavModule} from '@angular/material/sidenav';

import { MenuComponent } from './core/menu/menu.component';
import { HeaderComponent } from './core/header/header.component';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    MenuComponent,
    MatSidenavModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  @ViewChild('drawer') drawer!: MatSidenav;
  ismobile?: Observable<boolean>;
  open = false;
  protected readonly title = signal('souve');
  private breakpointObserver = inject(BreakpointObserver);

  ngOnInit(): void {
     this.ismobile = this.breakpointObserver.observe([
      Breakpoints.Handset,
      '(max-width: 768px)'
    ])
      .pipe(
        map(result => result.matches),
        shareReplay({ bufferSize: 1, refCount: true })
      );
  }

  openMenu(): void {
    this.open = !this.open;
    this.drawer.toggle();
  }

}
