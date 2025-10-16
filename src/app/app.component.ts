import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { WeatherService } from './services/weather.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  input = '';
  loading = false;
  error = '';
  weather: any = null;

  constructor(private weatherService: WeatherService) {}

  async buscarClima() {
    this.error = '';
    this.weather = null;
    if (!this.input.trim()) {
      this.error = 'Digite um CEP (8 dígitos) ou nome de cidade.';
      return;
    }

    this.loading = true;
    try {
      this.weather = await this.weatherService.getWeather(this.input.trim());
    } catch (err: any) {
      this.error = err.message || 'Erro ao buscar clima.';
    } finally {
      this.loading = false;
    }
  }
}
