import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal<string>('learn-angular');
  protected readonly appTitle = signal<string>('My Recipe Box');

  protected sayHello(): void {
    console.log('Hello');
  }
  
  protected sayGoodBye(): void {
    console.log('Good Bye');
  }
}
