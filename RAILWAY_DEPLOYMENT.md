# 🚀 DESPLIEGUE EN RAILWAY - PABLEX EXCHANGE

## 📋 PASOS PARA DESPLEGAR EN RAILWAY:

### 1. **CREAR CUENTA EN RAILWAY**
- Ve a https://railway.app
- Crea cuenta con GitHub o Google
- Verifica tu email

### 2. **CREAR NUEVO PROYECTO**
- Click "New Project" 
- Selecciona "Deploy from GitHub repo"
- Conecta tu repositorio con el código de Pablex

### 3. **CONFIGURAR BASE DE DATOS**
- En Railway, click "+ Add Service"
- Selecciona "PostgreSQL"
- Railway creará automáticamente la variable `DATABASE_URL`

### 4. **CONFIGURAR VARIABLES DE ENTORNO**
En Railway Settings → Variables, agrega:

```bash
NODE_ENV=production
SESSION_SECRET=tu-secreto-ultra-seguro-2025
DATABASE_URL=${PGDATABASE_URL}  # Automático de Railway
EXCHANGE_PRIVATE_KEY=0x6481382b5c87b783a355e7cef8dd80a4f19a32a600b9b2b327cb50967645eaa6
```

### 5. **DEPLOYMENT AUTOMÁTICO**
- Railway detectará automáticamente:
  - ✅ `package.json` (scripts de build y start)
  - ✅ `railway.json` (configuración de deployment)
  - ✅ `Procfile` (comando de inicio)

### 6. **VERIFICAR DEPLOYMENT**
- Railway te dará una URL: `https://pablex-production.up.railway.app`
- Verifica que la app funcione correctamente
- Revisa los logs en Railway Dashboard

## 🔧 CONFIGURACIÓN TÉCNICA:

- **Build Command**: `npm run build`
- **Start Command**: `npm start`
- **Port**: Railway usa la variable `PORT` automáticamente
- **Database**: PostgreSQL automático con Railway
- **SSL**: Railway maneja HTTPS automáticamente

## ✅ VERIFICACIÓN POST-DEPLOYMENT:

1. **Salud del servidor**: `https://tu-app.railway.app/api/health`
2. **Precios en tiempo real**: `https://tu-app.railway.app/api/prices`
3. **Interfaz completa**: `https://tu-app.railway.app`

## 💰 COSTOS:

- **Plan Gratuito**: $5 de créditos gratis
- **Plan Pro**: ~$5-10/mes para tu app
- **Base de datos**: Incluida en el plan

¡Tu exchange Pablex estará funcionando 24/7 en Railway! 🎉