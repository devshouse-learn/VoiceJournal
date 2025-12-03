#!/bin/bash

# 🎙️ VoiceJournal - Script de Inicio
# ================================

echo "🎙️  Iniciando VoiceJournal..."
echo ""

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado"
    echo "📥 Por favor instala Node.js desde https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js detectado: $(node --version)"
echo ""

# Verificar si las dependencias están instaladas
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependencias..."
    npm install
    echo ""
fi

# Iniciar la aplicación
echo "🚀 Iniciando la aplicación..."
echo "📍 La app se abrirá en: http://localhost:3000"
echo ""
echo "💡 Consejos:"
echo "   - Usa Chrome, Edge o Safari para mejor compatibilidad"
echo "   - Permite el acceso al micrófono cuando se solicite"
echo "   - Prueba el modo invitado para comenzar rápido"
echo ""
echo "⏹️  Para detener: presiona Ctrl+C"
echo ""

npm start
