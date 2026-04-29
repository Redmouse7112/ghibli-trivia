# 🌿 Ghibli Trivia

Juego de trivia dinámico basado en la [Studio Ghibli API](https://ghibliapi.dev).

## 🚀 Cómo correr el proyecto

### Requisitos
- Node.js 18+
- npm

### Instalación

```bash
git clone <tu-repo>
cd ghibli-trivia
npm install
npm run dev
```

Abrí http://localhost:5173 en tu navegador.

## 🎮 Modos de juego

- **Normal:** 10 preguntas, puntaje final sobre 10.
- **Sudden Death:** Preguntas infinitas hasta que falles una.

## ⚙️ Dificultad

| Nivel  | Tiempo por pregunta |
|--------|-------------------|
| Fácil  | 20 segundos       |
| Medio  | 12 segundos       |
| Difícil| 6 segundos        |

## ✨ Features

- Preguntas generadas dinámicamente desde la API
- 5 tipos de preguntas (director, año, RT score, personaje, duración)
- Timer animado con cambio de color
- Sistema de racha con multiplicador x2
- Leaderboard local (top 5)
- Modo Sudden Death
- Manejo de loading y errores de red