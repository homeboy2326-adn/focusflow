# FocusFlow 🍅

Temporizador **Pomodoro** + **lista de tareas**, en una ventana minimalista que se queda **siempre encima** para acompañarte mientras trabajas.

Creado por *Fleet Manager* · _Concéntrate. Descansa. Repite._

## ✨ Características

- ⏱️ **Tres modos de temporizador**: Enfoque (25 min), Descanso (5 min) y Descanso largo (15 min).
- 🔁 **Ciclos automáticos**: al terminar un enfoque pasa al descanso, con descanso largo cada 4 enfoques.
- ✅ **Lista de tareas** con marcar/completar y eliminar.
- 📊 **Contador diario** de enfoques completados (se reinicia cada día).
- 💾 **Persistencia local**: tus tareas y tu progreso se guardan en el navegador (`localStorage`).
- 🔔 **Aviso sonoro** al finalizar cada sesión.
- 📌 **Siempre encima**: como app de escritorio (Electron) flota sobre las demás ventanas; puedes fijar/soltar con un clic.

## 🚀 Uso

### En el navegador

Abre `index.html` directamente en tu navegador. El temporizador y las tareas funcionan sin instalar nada (la barra de título y el modo "siempre encima" solo aparecen en la app de escritorio).

### Como app de escritorio (Electron)

Requisitos: [Node.js](https://nodejs.org/) instalado.

```bash
# Instalar dependencias
npm install

# Ejecutar la app
npm start
```

### Generar el ejecutable para Windows

```bash
npm run build
```

El portable `FocusFlow.exe` se genera en la carpeta `release/`.

## 🛠️ Tecnología

- [Electron](https://www.electronjs.org/) para la app de escritorio.
- HTML, CSS y JavaScript puro (sin frameworks) para la interfaz.
- `localStorage` para guardar tareas y estadísticas.

## 📂 Estructura del proyecto

| Archivo | Descripción |
|---|---|
| `index.html` | Interfaz y lógica de la app (temporizador + tareas). |
| `main.js` | Proceso principal de Electron (ventana, "siempre encima"). |
| `preload.js` | Puente seguro entre la página y Electron. |
| `package.json` | Configuración del proyecto y scripts de build. |

## 📄 Licencia

Distribuido bajo la licencia **MIT**.
