# 🎙️ VoiceJournal

**Tu diario inteligente con reconocimiento de voz, análisis de emociones e IA conversacional**

VoiceJournal es una aplicación moderna de journaling que te permite crear entradas hablando naturalmente. La app transcribe tu voz, analiza tus emociones, organiza por temas y te permite conversar con una IA que te escucha y te responde.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/React-18.2.0-61dafb)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Características Principales

### 🎤 Reconocimiento de Voz
- Transcripción en tiempo real usando Web Speech API
- Soporte para **35+ idiomas**
- Cambio de idioma dinámico durante la grabación

### 🧠 Análisis Inteligente
- **Detección automática de emociones** (9 emociones: feliz, triste, ansioso, calmado, emocionado, enojado, confundido, agradecido, neutral)
- **Categorización por temas** (8 categorías: trabajo, personal, salud, relaciones, sueños, metas, gratitud, otros)
- Análisis de patrones y tendencias emocionales

### 💬 Chat con IA
- Asistente conversacional que te escucha
- Respuestas contextuales basadas en tu journal
- Ambiente seguro y confidencial para expresarte

### 📅 Calendario y Organización
- **Vista de Calendario**: Visualiza tus entradas en un calendario interactivo
- **Búsqueda Avanzada**: Filtra por emoción, fecha (hoy, semana, mes), y ordenamiento
- **Búsqueda por Texto**: Encuentra entradas por palabras clave

### ⚙️ Configuración y Datos
- **Exportar a JSON**: Descarga todas tus entradas
- **Importar desde JSON**: Restaura tus datos
- **Modo Oscuro**: Toggle entre modo claro y oscuro
- **Recordatorios**: Configura recordatorios diarios
- **Estadísticas de Almacenamiento**: Ve cuánto espacio usas

### 📊 Dashboard y Analytics
- Panel con estadísticas en tiempo real
- Gráficos de distribución emocional
- Gráficos de temas frecuentes
- Seguimiento de actividad semanal

### 🌍 Multiidioma
Soporte completo para más de 30 idiomas incluyendo:
- 🇪🇸 Español
- 🇺🇸 English
- 🇫🇷 Français
- 🇩🇪 Deutsch
- 🇧🇷 Português
- 🇮🇹 Italiano
- 🇯🇵 日本語
- 🇨🇳 中文
- 🇰🇷 한국어
- 🇸🇦 العربية
- 🇷🇺 Русский
- 🇮🇳 हिन्दी
- Y muchos más...

### 🔐 Autenticación Flexible
- **Modo Invitado**: Prueba sin registro
- **Cuenta Personal**: Guarda tus datos de forma permanente
- Login y registro simple
- Perfil de usuario personalizado

### 🎨 Interfaz Moderna
- Diseño limpio con gradientes y animaciones
- **Modo Oscuro**: Cambia entre tema claro y oscuro
- Responsive: funciona en escritorio, tablet y móvil
- Menú lateral intuitivo con iconos
- Transiciones y efectos suaves

### 🔒 Privacidad y Seguridad
- Almacenamiento local (LocalStorage)
- Sin servidores externos
- Control total sobre tus datos
- Exporta o elimina cuando quieras

## 🚀 Inicio Rápido

### Prerequisitos
- Node.js 14+ instalado
- Navegador moderno (Chrome, Edge, Safari) con soporte para Web Speech API

### Instalación

```bash
# 1. Navega a la carpeta del proyecto
cd VoiceJournal

# 2. Instala las dependencias
npm install

# 3. Inicia la aplicación
npm start
```

La aplicación se abrirá en `http://localhost:3000`

### Uso Rápido

1. **Inicia sesión o continúa como invitado**
2. **Presiona el botón de micrófono** en el Dashboard
3. **Habla naturalmente** - la app transcribirá tu voz
4. **Detén la grabación** - la entrada se guardará automáticamente
5. **Explora** el chat con IA, tus entradas y analytics

## 📱 Características Detalladas

### 🏠 Dashboard
- Vista general de estadísticas
- Acceso rápido al grabador de voz
- Últimas 3 entradas del journal
- Contador de entradas totales, esta semana y este mes

### 📓 Mi Diario
- Lista completa de todas tus entradas
- **Búsqueda Avanzada**: Filtra por emoción, fecha (hoy/semana/mes), ordenamiento (más nuevo/viejo/largo)
- Búsqueda de texto en tiempo real
- Visualización de emociones con emojis
- Editar y eliminar entradas

### 📅 Calendario
- Vista mensual de todas tus entradas
- Navegación entre meses
- Selecciona un día para ver sus entradas
- Indicadores visuales de emociones en cada día
- Resumen rápido de fecha seleccionada

### 💬 Chat con IA
- Pregúntale sobre tus emociones
- Solicita consejos de journaling
- Conversación natural y empática
- Análisis de patrones en tu journal
- Historial de conversación

### 📊 Analytics
- Gráficos de distribución emocional
- Distribución de temas/categorías
- Actividad por día de la semana
- Insights automáticos
- Emociones más frecuentes

### ⚙️ Configuración
- **Perfil**: Nombre, email, fecha de registro
- **Apariencia**: Toggle de modo oscuro
- **Notificaciones**: Activar/desactivar recordatorios
- **Recordatorios**: Configurar hora del recordatorio diario
- **Datos y Almacenamiento**: Ver espacio usado, exportar a JSON, importar desde JSON
- **Zona de Peligro**: Eliminar todos los datos
- **Información**: Versión de la app

## 🔒 Privacidad y Datos

- **Modo Invitado**: Los datos se borran al cerrar la app
- **Cuenta Personal**: Los datos se guardan en localStorage
- **Sin servidor**: Todo funciona localmente en tu navegador
- **Confidencial**: Tus datos nunca salen de tu dispositivo

## 🛠️ Tecnologías Utilizadas

- **React 18**: Framework principal
- **Web Speech API**: Reconocimiento de voz
- **i18next**: Sistema de traducción
- **Context API**: Gestión de estado
- **Lucide React**: Iconos modernos
- **CSS3**: Estilos y animaciones

## 📖 Estructura del Proyecto

```
VoiceJournal/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Auth.js              # Login y registro
│   │   ├── Sidebar.js           # Menú lateral
│   │   ├── Dashboard.js         # Vista principal
│   │   ├── VoiceRecorder.js     # Grabador de voz
│   │   ├── JournalList.js       # Lista de entradas
│   │   ├── AIChat.js            # Chat con IA
│   │   ├── Analytics.js         # Estadísticas
│   │   └── *.css                # Estilos de componentes
│   ├── context/
│   │   ├── AuthContext.js       # Contexto de autenticación
│   │   └── JournalContext.js    # Contexto del journal
│   ├── App.js                   # Componente principal
│   ├── App.css
│   ├── index.js
│   ├── index.css
│   └── i18n.js                  # Configuración de idiomas
├── package.json
└── README.md
```

## 🎯 Casos de Uso

### Desarrollo Personal
- Reflexiona sobre tu día
- Identifica patrones emocionales
- Establece y sigue metas

### Salud Mental
- Journaling terapéutico
- Seguimiento de estado de ánimo
- Expresión emocional segura

### Productividad
- Registro de logros diarios
- Seguimiento de proyectos
- Organización de pensamientos

### Creatividad
- Captura ideas rápidamente
- Registro de sueños
- Brainstorming por voz

## 🌟 Ventajas de VoiceJournal

✅ **Más rápido que escribir**: Habla naturalmente  
✅ **Multiidioma**: Cambia de idioma al instante  
✅ **Análisis automático**: Detecta emociones y temas  
✅ **IA conversacional**: Habla con confianza  
✅ **Sin barreras**: Modo invitado disponible  
✅ **Privado**: Datos locales, sin servidor  
✅ **Responsive**: Funciona en cualquier dispositivo  
✅ **Moderno**: UI atractiva e intuitiva  

## 🎤 Idiomas de Reconocimiento de Voz Soportados

La aplicación soporta reconocimiento de voz en 35+ idiomas:

**Europeos**: Español, Inglés, Francés, Alemán, Italiano, Portugués, Holandés, Polaco, Turco, Sueco, Danés, Noruego, Finlandés, Checo, Griego, Hebreo, Ruso, Ucraniano, Rumano, Húngaro, Catalán, Eslovaco, Búlgaro, Croata, Serbio

**Asiáticos**: Japonés, Chino, Coreano, Hindi, Tailandés, Vietnamita, Indonesio, Malayo, Bengalí

**Otros**: Árabe

## 🚧 Roadmap Futuro

- [ ] Exportar entradas a PDF
- [ ] Sincronización en la nube (opcional)
- [ ] Recordatorios de journaling
- [ ] Más idiomas
- [ ] Temas personalizados
- [ ] Compartir entradas (opcional)
- [ ] App móvil nativa

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 🙏 Agradecimientos

- Web Speech API por el reconocimiento de voz
- React team por el excelente framework
- Lucide por los hermosos iconos
- i18next por el sistema de traducción

## 📞 Soporte

¿Tienes preguntas? ¿Encontraste un bug?

- Abre un issue en GitHub
- Revisa la documentación
- Contacta al equipo de desarrollo

---

**Hecho con ❤️ para tu bienestar emocional**

🎙️ **VoiceJournal** - Habla, reflexiona, crece
