# 📱 GENERAR APK PABLEX EXCHANGE

## 🚀 INSTRUCCIONES COMPLETAS PARA ANDROID STUDIO

### 📋 REQUISITOS:
1. Android Studio instalado
2. Java JDK 8+ instalado
3. Node.js instalado

### 📥 PASO 1: PREPARAR PROYECTO
```bash
# 1. Clonar/descargar el proyecto desde Replit
# 2. En la carpeta del proyecto:
npm install
npm run build
npx cap sync android
```

### 📲 PASO 2: ABRIR EN ANDROID STUDIO
```bash
npx cap open android
```

### 🔨 PASO 3: GENERAR APK EN ANDROID STUDIO

#### OPCIÓN A: APK DEBUG (RÁPIDO)
1. Build → Build Bundle(s) / APK(s) → Build APK(s)
2. Esperar a que compile
3. APK listo en: `android/app/build/outputs/apk/debug/app-debug.apk`

#### OPCIÓN B: APK FIRMADO (RECOMENDADO)
1. **Build → Generate Signed Bundle / APK**
2. **Seleccionar "APK"**
3. **Crear nuevo Keystore:**
   - Key store path: `pablex-keystore.jks`
   - Password: `pablex123456`
   - Key alias: `pablex-key`
   - Key password: `pablex123456`
   - Validity: 25 años
   - First/Last Name: Pablex Exchange
   - Organization: Pablex Corp
   - Country: US

4. **Siguiente → Seleccionar "release" → Finish**
5. **APK listo en:** `android/app/build/outputs/apk/release/app-release.apk`

### 📤 PASO 4: DISTRIBUIR APK

#### 🌐 SUBIR A LA NUBE:
- **Google Drive**: Sube el APK y comparte enlace
- **Dropbox**: Sube el APK y comparte enlace público
- **MediaFire/WeTransfer**: Para archivos temporales

#### 📱 INSTRUCCIONES PARA USUARIOS:
1. **Habilitar instalación de fuentes desconocidas:**
   - Android: Configuración → Seguridad → Fuentes desconocidas ✅
   
2. **Instalar:**
   - Descargar el APK en el celular
   - Tocar el archivo descargado
   - Permitir instalación
   - Abrir app "Pablex Exchange"

### ⚠️ NOTAS IMPORTANTES:
- El APK DEBUG funciona pero muestra alertas de seguridad
- El APK FIRMADO es más profesional y seguro
- Guarda el archivo `pablex-keystore.jks` - lo necesitarás para actualizaciones
- La app funciona igual que en navegador pero como aplicación nativa

### 📋 ESPECIFICACIONES TÉCNICAS:
- **Package ID**: com.pablex.exchange
- **Versión**: 1.0.0 (1)
- **Target SDK**: 34 (Android 14)
- **Min SDK**: 24 (Android 7.0)
- **Permisos**: Internet, Cámara, Almacenamiento, Red

¡Tu aplicación Pablex Exchange estará lista para distribuir a múltiples usuarios!