# Tarea de Arreglos (Backend + Frontend)

Cinco ejercicios de arreglos resueltos con **Node.js + Express** (backend) y **HTML/CSS/JavaScript** (frontend).

## Ejercicios
1. Contar votos aprobatorios (>= 50)
2. Suma total de una jornada
3. Mayor y menor con posicion
4. Buscar un codigo exacto
5. Empates en el primer lugar

## Requisitos
- [Node.js](https://nodejs.org) 18 o superior

## Como ejecutarlo
```bash
npm install
npm start
```
Abre http://localhost:3000 en el navegador.

## Pruebas de la logica
```bash
npm test
```

## Estructura
```
tarea-arreglos/
├── server.js        # Backend: rutas y validaciones (Express)
├── logica.js        # Logica de los 5 ejercicios
├── test.js          # Pruebas rapidas
└── public/          # Frontend
    ├── index.html
    ├── style.css
    └── app.js
```

## Como funciona
El frontend lee los numeros, los envia por `fetch` (POST) a `/api/ejercicio/:id`, el backend valida y ejecuta la logica, y devuelve un JSON que el frontend muestra en pantalla.
