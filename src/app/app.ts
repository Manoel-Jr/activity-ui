import { Component, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {

  constructor(private titleService: Title) {}

  ngOnInit(): void {
    this.titleService.setTitle('Gerenciador de Atividades');
  }
}
