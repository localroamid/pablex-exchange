# 🚀 COMANDOS PARA GENERAR APK FIRMADA

## ✅ Todo está preparado, solo ejecuta estos comandos:

### 📋 PASO 1: Ir a la carpeta android
```cmd
cd android
```

### 📋 PASO 2: Generar APK firmada con un solo comando
```cmd
./gradlew assembleRelease -Pandroid.injected.signing.store.file=../pablex-keystore.jks -Pandroid.injected.signing.store.password=pablex123 -Pandroid.injected.signing.key.alias=pablex -Pandroid.injected.signing.key.password=pablex123
```

### 📋 ALTERNATIVA - Si el comando anterior falla:
```cmd
./gradlew clean
./gradlew assembleRelease
```

## 🔑 CREDENCIALES DEL KEYSTORE:
- **Archivo**: pablex-keystore.jks  
- **Store Password**: pablex123
- **Key Alias**: pablex
- **Key Password**: pablex123

## 📱 UBICACIÓN DE LA APK:
La APK firmada estará en:
```
android/app/build/outputs/apk/release/app-release.apk
```

## 🎯 COMANDO COMPLETO PASO A PASO:

1. **Abrir terminal/CMD en la carpeta del proyecto**
2. **Ejecutar**:
```cmd
cd android
./gradlew assembleRelease -Pandroid.injected.signing.store.file=../pablex-keystore.jks -Pandroid.injected.signing.store.password=pablex123 -Pandroid.injected.signing.key.alias=pablex -Pandroid.injected.signing.key.password=pablex123
```

## ✅ RESULTADO:
- APK firmada lista para instalar
- Con TODOS los cambios de conexión aplicados
- Funcionará perfectamente con el servidor

¡Ejecuta estos comandos y tendrás tu APK funcional!