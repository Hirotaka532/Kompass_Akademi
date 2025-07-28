# Kompass Akademi - Test Vocacional

<div align="center">
  <img src="src/assets/logo_kompass.png" alt="Kompass Akademi Logo" width="200"/>
</div>

<div align="center">
  Tu brújula hacia el futuro académico.
</div>

## 🚀 Resumen del Proyecto

Es una plataforma web integral diseñada para la orientación vocacional. Su objetivo principal es guiar a los estudiantes en la elección de su carrera universitaria, ayudándoles a descubrir sus intereses y aptitudes a través de un test personalizado. Además, ofrece herramientas para explorar y comparar diversas opciones académicas y la posibilidad de contactar a profesionales para un asesoramiento más profundo.

## ✨ Características Principales

<table style="width:100%; background-color:#f5f5f5; border-collapse:collapse; text-align:center;">
  <tr>
    <td><strong>Test Vocacional Personalizado:</strong><br>Un cuestionario interactivo que evalúa tus intereses y aptitudes para sugerir perfiles profesionales y carreras afines.</td>
    <td><strong>Resultados Detallados:</strong><br>Obtén un análisis de tu perfil principal, porcentajes de afinidad con otras áreas y una lista de carreras universitarias recomendadas. ¡Puedes guardar tus resultados en PDF!</td>
  </tr>
  <tr>
    <td><strong>Explorador de Carreras:</strong><br>Navega por una amplia base de datos de carreras, con opciones de búsqueda y filtrado por área de estudio y universidad.</td>
    <td><strong>Explorador de Universidades:</strong><br>Descubre universidades, filtra por tipo (pública/privada) y área, y accede a información detallada sobre sus sedes, carreras y fortalezas.</td>
  </tr>
  <tr>
    <td><strong>Comparador de Carreras:</strong><br>Selecciona dos carreras y visualiza una tabla comparativa con aspectos clave como duración, campo laboral, salario promedio y requisitos.</td>
    <td><strong>Contacto con Psicóloga:</strong><br>Accede a un formulario para solicitar una consulta con una psicóloga especializada en orientación vocacional.</td>
  </tr>
</table>

## 🛠️ Tecnologías Utilizadas

Este proyecto fue desarrollado utilizando las siguientes tecnologías:

*   **Frontend:**
    *   **React:** ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=white)
    *   **TypeScript:** ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
    *   **Vite:** ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
    *   **CSS:** ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
    *   **React Icons:** ![React Icons](https://img.shields.io/badge/React_Icons-E63946?style=for-the-badge&logo=react-icons&logoColor=white)
    *   **jsPDF & jspdf-autotable:** ![jsPDF](https://img.shields.io/badge/jsPDF-FF0000?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)

## ⚙️ Instalación y Uso

Para ejecutar este proyecto localmente, sigue estos pasos:

### Prerrequisitos

Asegúrate de tener [Node.js](https://nodejs.org/) (que incluye npm) instalado en tu sistema.

### 1. Clonar el Repositorio

\`\`\`bash
git clone https://github.com/Hirotaka532/Kompass_Akademi.git
cd Kompass_Akademi
\`\`\`

Si descargaste el código como un archivo ZIP desde v0.dev, simplemente descomprime el archivo y navega a la carpeta raíz del proyecto en tu terminal.

### 2. Instalar Dependencias

Una vez en la carpeta raíz del proyecto, instala las dependencias:

\`\`\`bash
npm install
\`\`\`

### 3. Ejecutar la Aplicación

Inicia el servidor de desarrollo:

\`\`\`bash
npm run dev
\`\`\`

La aplicación se abrirá automáticamente en tu navegador predeterminado en `http://localhost:5173/` (o una dirección similar que se mostrará en tu terminal).

## 📂 Estructura del Proyecto

\`\`\`
kompass-akademi/
├── public/
│   └── assets/
│       └── logo_kompass.png
├── src/
│   ├── App.css
│   ├── App.tsx
│   ├── main.tsx
│   ├── vite-env.d.ts
│   ├── components/
│   │   ├── ComparadorCarreras.tsx
│   │   ├── ContactoPsicologa.tsx
│   │   ├── PaginaBienvenida.css
│   │   ├── PaginaBienvenida.tsx
│   │   ├── Tooltip.tsx
│   │   ├── ViewCarreras.css
│   │   ├── ViewCarreras.tsx
│   │   ├── ViewUni.css
│   │   └── ViewUni.tsx
│   ├── data/
│   │   ├── carreras.ts
│   │   ├── comparador.ts
│   │   ├── preguntas.ts
│   │   └── universidades.ts
│   ├── hooks/
│   │   └── useTestVocacional.ts
│   ├── types/
│   │   └── index.ts
│   └── utils/
│       ├── evaluacion.ts
│       └── randomizar.ts
├── .eslintrc.cjs
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
└── README.md
\`\`\`

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si deseas mejorar este proyecto, por favor, sigue estos pasos:

1.  Haz un fork del repositorio.
2.  Crea una nueva rama (`git checkout -b feature/nueva-funcionalidad`).
3.  Realiza tus cambios y haz commit (`git commit -m 'feat: Añadir nueva funcionalidad'`).
4.  Sube tus cambios (`git push origin feature/nueva-funcionalidad`).
5.  Abre un Pull Request.

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Consulta el archivo `LICENSE` para más detalles.

---
