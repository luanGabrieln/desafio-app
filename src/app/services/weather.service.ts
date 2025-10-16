import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  constructor(private http: HttpClient) {}

  async getWeather(input: string): Promise<any> {
    try {
      let city = '';
      let lat = 0;
      let lon = 0;

      
      if (/^\d{8}$/.test(input)) {
        const viaCep: any = await lastValueFrom(this.http.get(`https://viacep.com.br/ws/${input}/json/`));
        if (viaCep.erro) throw new Error('CEP não encontrado');
        city = viaCep.localidade;
      } else {
        city = input;
      }

      
      const geo: any = await lastValueFrom(
        this.http.get(`https://nominatim.openstreetmap.org/search?city=${city}&format=json&limit=1`)
      );
      if (!geo.length) throw new Error('Cidade não encontrada');

      lat = geo[0].lat;
      lon = geo[0].lon;

      
      const weather: any = await lastValueFrom(
        this.http.get(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=America/Sao_Paulo`
        )
      );

      const w = weather.current;

     
      const weatherCodes: Record<number, string> = {
        0: 'Céu limpo ',
        1: 'Principalmente limpo ',
        2: 'Parcialmente nublado ',
        3: 'Nublado ',
        45: 'Névoa ',
        48: 'Névoa gelada ',
        51: 'Garoa leve ',
        61: 'Chuva leve ',
        63: 'Chuva moderada ',
        65: 'Chuva forte ',
        71: 'Neve leve ',
        80: 'Aguaceiros ',
        95: 'Tempestade '
      };

      return {
        city,
        temp: w.temperature_2m,
        humidity: w.relative_humidity_2m ?? 'N/A',
        wind: w.wind_speed_10m,
        condition: weatherCodes[w.weather_code] || `Código ${w.weather_code}`,
        datetime: w.time
      };
    } catch (err: any) {
      throw new Error(err.message || 'Erro ao buscar clima');
    }
  }
}
