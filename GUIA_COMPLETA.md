# 📖 GUÍA COMPLETA - VoiceJournal

## Tabla de Contenidos
1. [Características](#características)
2. [Instalación](#instalación)
3. [Uso Detallado](#uso-detallado)
4. [Componentes](#componentes)
5. [Idiomas](#idiomas)
6. [Privacidad](#privacidad)
7. [Troubleshooting](#troubleshooting)
8. [FAQ](#faq)

---

## 🌟 Características

### Reconocimiento de Voz
VoiceJournal utiliza la **Web Speech API** del navegador para transcribir tu voz en tiempo real.

**Características:**
- Transcripción continua y en tiempo real
- Soporte para 35+ idiomas
- Cambio de idioma dinámico
- Alta precisión con micrófono de calidad

**Navegadores compatibles:**
- ✅ Google Chrome (recomendado)
- ✅ Microsoft Edge
- ✅ Safari
- ⚠️ Firefox (soporte limitado)

### Análisis de Emociones

La app analiza el contenido de tu texto para detectar emociones:

**Emociones detectadas:**
- 😊 Feliz
- 😢 Triste
- 😰 Ansioso
- 😌 Calmado
- 🤩 Emocionado
- 😠 Enojado
- 😕 Confundido
- 🙏 Agradecido
- 😐 Neutral

**Funcionamiento:**
El análisis se basa en palabras clave y patrones de lenguaje natural. Cuanto más escribas, más precisos serán los insights.

### Categorización por Temas

Organización automática en categorías:

**Temas disponibles:**
- 💼 Trabajo
- 👤 Personal
- 🏥 Salud
- ❤️ Relaciones
- 🌙 Sueños
- 🎯 Metas
- 🙏 Gratitud
- 📝 Otros

### Chat con IA

Asistente conversacional inteligente que:
- Responde preguntas sobre tu journal
- Proporciona insights sobre tus emociones
- Ofrece consejos de bienestar
- Mantiene conversaciones empáticas

**Preguntas que puedes hacer:**
- "¿Cómo me he sentido esta semana?"
- "¿Cuántas entradas tengo?"
- "Dame un consejo para escribir mejor"
- "¿Sobre qué temas escribo más?"

---

## 🔧 Instalación

### Requisitos del Sistema
- Node.js 14.0 o superior
- npm 6.0 o superior
- 100MB de espacio en disco
- Navegador moderno con Web Speech API

### Instalación Paso a Paso

```bash
# 1. Clonar o descargar el proyecto
cd VoiceJournal

# 2. Instalar dependencias
npm install

# 3. Iniciar en modo desarrollo
npm start

# 4. Build para producción (opcional)
npm run build
```

### Permisos Necesarios
La aplicación solicitará permiso para:
- 🎤 **Micrófono**: Para grabar tu voz
- 💾 **LocalStorage**: Para guardar tus datos localmente

---

## 📱 Uso Detallado

### Autenticación

#### Modo Invitado
**Ventajas:**
- Acceso inmediato sin registro
- Prueba todas las funciones
- Ideal para demos

**Limitaciones:**
- Datos temporales (se borran al cerrar)
- Sin sincronización
- Advertencia visible

#### Cuenta Personal
**Ventajas:**
- Datos guardados permanentemente
- Perfil personalizado
- Historial completo

**Proceso:**
1. Clic en "Registrarse"
2. Ingresar nombre, email y contraseña
3. Login automático

### Dashboard

El Dashboard es tu hub central:

**Estadísticas en tiempo real:**
- Total de entradas
- Emoción predominante
- Tema más frecuente
- Entradas esta semana

**Grabador de voz:**
- Botón grande y visible
- Selector de idioma
- Indicador de grabación
- Vista previa de transcripción

**Entradas recientes:**
- Últimas 3 entradas
- Vista rápida
- Acceso directo

### Crear Entrada con Voz

**Proceso completo:**

1. **Preparación**
   - Asegúrate de estar en un lugar tranquilo
   - Verifica que tu micrófono funcione
   - Selecciona el idioma correcto

2. **Grabación**
   - Presiona el botón de micrófono
   - Habla naturalmente
   - Observa la transcripción en tiempo real
   - No necesitas pausar entre frases

3. **Finalización**
   - Presiona el botón cuadrado para detener
   - Espera el análisis (1-2 segundos)
   - La entrada se guarda automáticamente

4. **Revisión**
   - Ve a "Mi Diario" para ver la entrada
   - Verifica emoción y tema detectados
   - Elimina si es necesario

### Mi Diario

Vista completa de todas tus entradas:

**Filtros disponibles:**
- Por tema (trabajo, personal, etc.)
- Búsqueda de texto
- Ver todas

**Cada entrada muestra:**
- Emoji de emoción
- Categoría/tema
- Fecha y hora
- Texto completo
- Idioma de grabación
- Opciones de eliminar

**Interacciones:**
- Expandir/colapsar texto largo
- Eliminar con confirmación
- Filtrar y buscar

### Chat con IA

Interfaz de chat moderna:

**Cómo usar:**
1. Escribe tu pregunta
2. Presiona Enter o el botón de enviar
3. Espera la respuesta (1-2 segundos)
4. Continúa la conversación

**Tipos de consultas:**

**Análisis personal:**
- "¿Cómo me siento?"
- "¿Cuál es mi emoción predominante?"

**Estadísticas:**
- "¿Cuántas entradas tengo?"
- "¿Sobre qué escribo más?"

**Consejos:**
- "Dame un consejo"
- "¿Cómo puedo escribir mejor?"

**General:**
- "Hola"
- "Gracias"
- Conversación natural

### Analytics

Panel de análisis visual:

**Gráficos incluidos:**

1. **Emociones**
   - Barras de progreso
   - Porcentajes exactos
   - Emojis visuales
   - Ordenadas por frecuencia

2. **Temas**
   - Distribución por categorías
   - Conteo de entradas
   - Visualización en barras

3. **Actividad Semanal**
   - Gráfico de columnas
   - Por día de la semana
   - Identifica patrones

4. **Insights Automáticos**
   - Emoción predominante
   - Tema más común
   - Total de entradas
   - Día más activo

---

## 🌍 Idiomas

### Idiomas de Interfaz (35+)

La interfaz puede mostrarse en:
- Español, English, Français, Deutsch
- Português, Italiano, 日本語, 中文
- 한국어, العربية, Русский, हिन्दी
- Y muchos más...

### Idiomas de Reconocimiento de Voz

**Europeos (21):**
- Español (España y variantes)
- Inglés (US, UK, AU, etc.)
- Francés, Alemán, Italiano
- Portugués (Brasil y Portugal)
- Holandés, Polaco, Turco
- Sueco, Danés, Noruego, Finlandés
- Checo, Griego, Hebreo
- Ruso, Ucraniano, Rumano
- Húngaro, Catalán

**Asiáticos (9):**
- Japonés, Chino (simplificado)
- Coreano, Hindi
- Tailandés, Vietnamita
- Indonesio, Malayo, Bengalí

**Otros (5):**
- Árabe, Eslovaco, Búlgaro
- Croata, Serbio

### Cambiar Idioma

**Interfaz:**
1. Menú lateral → 🌍 Idioma
2. Seleccionar de la lista
3. Cambio instantáneo

**Grabación de voz:**
1. Selector en el grabador
2. Dropdown de idiomas
3. Elegir antes de grabar

---

## 🔒 Privacidad y Seguridad

### Almacenamiento Local
- Todos los datos en **localStorage**
- Sin servidores externos
- Sin sincronización en la nube
- Control total de tus datos

### Modo Invitado
- Datos temporales
- Se borran al cerrar
- Advertencia visible
- Sin persistencia

### Cuenta Personal
- Datos en tu dispositivo
- Vinculados a tu email (simulado)
- Permanentes hasta que elimines
- Sin registro en servidor

### Web Speech API
- Procesamiento en navegador
- Google puede procesar audio (Chrome)
- Safari usa Apple Speech
- Lee políticas del navegador

### Recomendaciones
✅ Usa modo invitado para probar  
✅ Crea cuenta para datos permanentes  
✅ No compartas información sensible crítica  
✅ Usa en dispositivo personal  
✅ Limpia caché si usas PC compartido  

---

## 🛠️ Troubleshooting

### Problemas Comunes

#### El micrófono no funciona

**Solución:**
1. Verifica permisos del navegador
2. Configuración → Privacidad → Micrófono
3. Permite acceso a tu navegador
4. Recarga la página
5. Prueba con otro navegador

#### No transcribe correctamente

**Solución:**
1. Verifica idioma seleccionado
2. Habla más claro
3. Acércate al micrófono
4. Reduce ruido ambiente
5. Prueba otro micrófono

#### Se perdieron mis datos

**Causa:** Modo invitado o localStorage borrado

**Prevención:**
- Usa cuenta personal
- No borres caché del navegador
- Haz backups manuales

#### La app no inicia

**Solución:**
```bash
# Borrar node_modules e reinstalar
rm -rf node_modules
npm install
npm start
```

#### Puerto 3000 ocupado

**Solución:**
```bash
# Usar otro puerto
PORT=3001 npm start
```

### Errores Específicos

#### "SpeechRecognition not supported"
- Tu navegador no soporta Web Speech API
- Usa Chrome, Edge o Safari

#### "Permiso denegado"
- Diste "Denegar" al permiso de micrófono
- Ve a configuración del navegador y cambia permiso

#### "Network error"
- Web Speech API requiere conexión a internet
- Verifica tu conexión

---

## ❓ FAQ

### ¿Es gratis?
Sí, completamente gratis y open source.

### ¿Necesito internet?
Sí, para el reconocimiento de voz (API del navegador).

### ¿Funciona en móvil?
Sí, responsive y compatible con móviles modernos.

### ¿Puedo exportar mis datos?
Actualmente no, pero está en el roadmap.

### ¿Hay límite de entradas?
No, solo limitado por el localStorage de tu navegador.

### ¿Puedo editar entradas?
Actualmente no, pero puedes eliminarlas.

### ¿La IA usa mis datos?
No, todo el análisis es local, basado en palabras clave.

### ¿Puedo usar sin micrófono?
No, la app está diseñada para voz principalmente.

### ¿Hay app móvil nativa?
No aún, pero la web es responsive.

### ¿Sincroniza entre dispositivos?
No, cada dispositivo tiene sus datos locales.

---

## 📞 Soporte

**Documentación:**
- README.md
- INICIO_RAPIDO.md
- Esta GUIA_COMPLETA.md

**Código:**
- Revisa los comentarios en el código
- Estructura clara y documentada

**Comunidad:**
- Reporta bugs en GitHub Issues
- Sugiere features
- Contribuye con PRs

---

## 🎉 Conclusión

VoiceJournal es tu compañero de bienestar emocional, combinando:
- 🎤 Tecnología de voz moderna
- 🧠 Análisis inteligente
- 💬 IA conversacional
- 🌍 Soporte global
- 🔒 Privacidad total

**¡Disfruta tu viaje de autodescubrimiento!**

🎙️ VoiceJournal - Habla, reflexiona, crece
