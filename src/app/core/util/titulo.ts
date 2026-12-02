import { Injectable, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

@Injectable()
export class TituloEps extends TitleStrategy {
  private readonly title = inject(Title);

  override updateTitle(estado: RouterStateSnapshot): void {
    const seccion = this.buildTitle(estado);
    this.title.setTitle(seccion ? `${seccion} · Mi EPS en Línea` : 'Mi EPS en Línea');
  }
}
