import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TimelineRulerComponent } from "./features/timeline-ruler/timeline-ruler";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TimelineRulerComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('wearable-data-dashboard');
}
