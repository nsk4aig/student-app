import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Studnet } from './studnet/studnet';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Studnet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app1');
}
