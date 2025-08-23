# 🚀 TUTORIAL COMPLETO: GENERAR APK POR CMD DESDE CERO

## 📋 PRERREQUISITOS
- ✅ Android Studio instalado
- ✅ Java JDK 11+ instalado
- ✅ Node.js instalado
- ✅ Git instalado (opcional)

---

## 📥 PASO 1: DESCARGAR PROYECTO

### Opción A: Descargar desde Replit
1. **En Replit**: Click en los 3 puntos (...) → "Download as zip"
2. **Descomprimir** en tu PC en una carpeta como `C:\Pablex`

### Opción B: Clonar desde Git (si tienes repositorio)
```cmd
git clone [URL_DEL_REPOSITORIO]
cd [NOMBRE_CARPETA]
```

---

## 🔧 PASO 2: PREPARAR ENTORNO

### 1. Abrir CMD/Terminal
```cmd
# Navegar a la carpeta del proyecto
cd C:\Pablex
# o donde hayas descomprimido
```

### 2. Instalar dependencias
```cmd
npm install
```

### 3. Verificar estructura
```cmd
dir
# Debes ver: android/, client/, server/, package.json, etc.
```

---

## 📱 PASO 3: PREPARAR CAPACITOR

### 1. Compilar frontend
```cmd
npm run build
```

### 2. Sincronizar con Android
```cmd
npx cap sync android
```

### 3. Verificar sincronización
```cmd
dir android
# Debe existir la carpeta android/
```

---

## 🔐 PASO 4: VERIFICAR KEYSTORE

### 1. Verificar keystore existe
```cmd
dir pablex-keystore.jks
# Debe mostrar el archivo
```

### 2. Si NO existe keystore, créalo:
```cmd
keytool -genkey -v -keystore pablex-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias pablex
```
**Passwords**: `pablex123` para todo

---

## 🚀 PASO 5: GENERAR APK

### 1. Ir a carpeta android
```cmd
cd android
```

### 2. Verificar Gradle funciona
```cmd
./gradlew --version
```

### 3. Limpiar builds anteriores
```cmd
./gradlew clean
```

### 4. Generar APK firmada (UN COMANDO)
```cmd
./gradlew assembleRelease -Pandroid.injected.signing.store.file=../pablex-keystore.jks -Pandroid.injected.signing.store.password=pablex123 -Pandroid.injected.signing.key.alias=pablex -Pandroid.injected.signing.key.password=pablex123
```

---

## 📍 PASO 6: ENCONTRAR TU APK

### 1. Ubicación del archivo
```cmd
# La APK estará en:
android\app\build\outputs\apk\release\app-release.apk
```

### 2. Verificar APK generada
```cmd
dir app\build\outputs\apk\release\
# Debe mostrar: app-release.apk
```

---

## 🏪 BONUS: GENERAR AAB PARA PLAY STORE

### Para Play Store necesitas AAB en lugar de APK:
```cmd
./gradlew bundleRelease -Pandroid.injected.signing.store.file=../pablex-keystore.jks -Pandroid.injected.signing.store.password=pablex123 -Pandroid.injected.signing.key.alias=pablex -Pandroid.injected.signing.key.password=pablex123
```

**AAB estará en:** `android\app\build\outputs\bundle\release\app-release.aab`

---

## ⚠️ SOLUCIÓN DE PROBLEMAS

### Error: "gradlew no reconocido"
```cmd
# En Windows usar:
gradlew.bat clean
gradlew.bat assembleRelease [parámetros]
```

### Error: "Java not found"
```cmd
# Verificar Java instalado:
java -version
# Si no está, instalar JDK 11+
```

### Error: "Android SDK not found"
- Abrir Android Studio
- Tools → SDK Manager
- Instalar Android SDK

### Error de permisos
```cmd
# En Linux/Mac:
chmod +x gradlew
```

---

## 🎯 COMANDOS RESUMIDOS

```cmd
# Desde la carpeta del proyecto:
cd C:\Pablex
npm install
npm run build
npx cap sync android
cd android

# Generar APK:
./gradlew assembleRelease -Pandroid.injected.signing.store.file=../pablex-keystore.jks -Pandroid.injected.signing.store.password=pablex123 -Pandroid.injected.signing.key.alias=pablex -Pandroid.injected.signing.key.password=pablex123

# APK estará en:
app\build\outputs\apk\release\app-release.apk
```

---

## ✅ RESULTADO FINAL

- **APK firmada** lista para instalar
- **Funciona** en cualquier Android
- **Lista para WhatsApp** o distribución
- **Con CORS** y conexión móvil arreglada
- **Precios en tiempo real** funcionando

¡Tu Pablex Exchange estará listo para usar! 📱⚡