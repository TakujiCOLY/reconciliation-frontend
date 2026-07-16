import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthInitializerService } from './core/auth/services/auth-initializer.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('reconciliation-frontend');

  private authInitializer =inject(AuthInitializerService);

  ngOnInit(): void {
    this.authInitializer.initialize().catch(console.error);
  }
}
