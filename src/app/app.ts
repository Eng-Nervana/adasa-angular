import { Component, signal } from '@angular/core';
import { navbar } from './Components/navbar/navbar';
import { RouterOutlet } from '@angular/router';
import { Footer } from './Components/footer/footer';



@Component({
  selector: 'app-root',
  imports: [navbar, RouterOutlet,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('taskApp');
}
