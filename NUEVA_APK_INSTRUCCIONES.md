# 🚀 INSTRUCCIONES PARA GENERAR APK FUNCIONAL

## ✅ TODOS LOS CAMBIOS YA ESTÁN APLICADOS EN EL CÓDIGO

### 🔧 Lo que está solucionado:
1. **CORS configurado** en el servidor
2. **URL fija** configurada en Capacitor  
3. **Detección automática** móvil/web
4. **Cliente actualizado** para móvil

## 📱 OPCIÓN 1: Generar APK en tu PC (RECOMENDADO)

### Prerrequisitos:
- Android Studio instalado
- Node.js instalado

### Pasos:
```bash
# 1. Descargar proyecto desde Replit
# 2. Abrir terminal en la carpeta del proyecto
# 3. Instalar dependencias
npm install

# 4. Compilar proyecto
npm run build

# 5. Sincronizar con Android
npx cap sync android

# 6. Abrir en Android Studio
npx cap open android

# 7. En Android Studio:
# Build → Generate Signed Bundle/APK
# Seleccionar APK
# Usar keystore: pablex-keystore.jks
# Password: pablex123
# Key alias: pablex
# Key password: pablex123
```

## 🔄 OPCIÓN 2: APK Debug Simple

```bash
# Si tienes problemas con signed APK, usa debug:
cd android
./gradlew assembleDebug
```

La APK estará en: `android/app/build/outputs/apk/debug/`

## ⚡ CONFIGURACIÓN IMPORTANTE YA APLICADA:

### Capacitor Config:
```typescript
server: {
  androidScheme: 'https',
  url: 'https://a24c21a6-cc5b-45e6-b3b6-ad8be9e13700-00-9lf33bh59n6q.global.replit.dev',
  cleartext: true
}
```

### CORS habilitado en servidor:
```javascript
res.header('Access-Control-Allow-Origin', '*');
res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
```

## 🎯 RESULTADO ESPERADO:
- ✅ Conexión exitosa al servidor
- ✅ Precios actualizándose en tiempo real  
- ✅ Portfolio funcionando
- ✅ Trading operativo

## 🚨 NOTA IMPORTANTE:
La app que tienes instalada NO tiene estos cambios. 
¡NECESITAS generar una nueva APK con estos arreglos!