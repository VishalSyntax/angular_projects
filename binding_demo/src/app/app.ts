import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('binding_demo');

  name="Om";
  password="Om@123";
  email="Omkar@gmail.com";

  color=null;

  ans= true;
  


}
