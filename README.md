# Desafio App - Clima por CEP ou Cidade 

## Descrição
Aplicativo simples feito em **Ionic + Angular 20 (Standalone Components) que permite buscar o clima atual, informando um CEP (8 dígitos) ou nome de cidade.

Exibe: cidade, temperatura (°C), condição, umidade, vento e data/hora da atualização.

## Tecnologias
- Angular 20 (Standalone)
- Ionic 8
- TypeScript
- HttpClient

## APIs Utilizadas
- [ViaCEP](https://viacep.com.br/) — Para converter CEP em cidade/estado  
- [Open-Meteo](https://open-meteo.com/) — Para obter os dados climáticos  
- [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api) — Para converter nome de cidade em coordenadas  

## Melhorias Futuras
- Mapear ícones de condição do tempo
- Exibir previsão para os próximos dias
- Melhorias na interface 