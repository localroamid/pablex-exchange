@echo off
echo 🔐 Creando keystore para Pablex Exchange...
echo.
echo INSTRUCCIONES:
echo 1. Presiona ENTER para todas las preguntas
echo 2. Cuando pregunte por contraseña, usa: pablex123
echo 3. Confirma la contraseña: pablex123
echo.
pause

keytool -genkey -v -keystore pablex-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias pablex-key

echo.
echo ✅ Keystore creado exitosamente!
echo 📱 Ahora puedes compilar tu APK
pause