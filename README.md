# Nuevo León Reporta

Plataforma web de participación ciudadana para reportar problemas urbanos en el estado de Nuevo León, México.

## Descripción

Nuevo León Reporta es una aplicación web que permite a los ciudadanos reportar problemas urbanos como baches, luminarias dañadas, basura acumulada, fugas de agua, entre otros. La plataforma facilita la comunicación entre ciudadanos y autoridades para mejorar la calidad de vida en nuestra comunidad.

## Características

### Para Ciudadanos
- Registro y autenticación de usuarios
- Creación de reportes con fotos y ubicación
- Seguimiento del estado de los reportes
- Visualización de reportes en mapa
- Historial de reportes personales

### Para Administradores
- Panel de administración completo
- Gestión de todos los reportes
- Cambio de estados (Pendiente, En Proceso, Resuelto)
- Gestión de usuarios
- Exportación de datos
- Estadísticas y métricas

## Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos personalizados
- **Bootstrap 5** - Framework CSS responsive
- **JavaScript** - Funcionalidad interactiva
- **Bootstrap Icons** - Iconografía
- **DataTables** - Tablas interactivas

## Estructura del Proyecto

```
nuevo-leon-reporta/
├── index.html              # Página principal
├── login.html              # Inicio de sesión
├── registro.html           # Registro de usuarios
├── crear-reporte.html      # Formulario de reportes
├── mis-reportes.html       # Lista de reportes del usuario
├── panel-admin.html        # Panel de administración
├── gestion-usuarios.html   # Gestión de usuarios (admin)
├── como-funciona.html      # Guía de uso
├── contacto.html           # Página de contacto
├── styles.css              # Estilos personalizados
├── script.js               # Funcionalidad JavaScript
└── README.md               # Documentación
```

## Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/erick_0110/nuevo-leon-reporta.git
```

2. Abre el archivo `index.html` en tu navegador o usa un servidor local.

## Uso

### Credenciales de Prueba

**Ciudadano:**
- Email: ciudadano@test.com
- Contraseña: 123456

**Encargado:**
- Email: encargado@test.com
- Contraseña: 123456

**Administrador:**
- Email: admin@test.com
- Contraseña: 123456

### Funcionalidades Principales

1. **Crear Reporte:**
   - Inicia sesión
   - Ve a "Nuevo Reporte"
   - Completa el formulario con título, categoría, ubicación y descripción
   - Sube una foto del problema
   - Envía el reporte

2. **Seguimiento:**
   - Consulta "Mis Reportes" para ver el estado
   - Recibe notificaciones de cambios de estado
   - Visualiza reportes en el mapa

3. **Administración:**
   - Accede al panel de administración
   - Gestiona reportes y usuarios
   - Exporta datos

## Características Implementadas

### Fase 1 (Actual)
- ✅ Diseño responsive con Bootstrap 5
- ✅ Formularios con validación
- ✅ Sistema de autenticación simulado
- ✅ CRUD de reportes
- ✅ Panel de administración
- ✅ Gestión de usuarios
- ✅ Filtros y búsqueda
- ✅ Interfaz intuitiva y amigable

### Próximas Fases
- Integración con backend real
- Base de datos persistente
- API RESTful
- Notificaciones en tiempo real
- App móvil

## Autor

**Erick** - [@erick_0110](https://github.com/erick_0110)

Proyecto desarrollado para la materia de Programación Web - FIME UANL

## Licencia

Este proyecto es de uso académico.

## Agradecimientos

- Bootstrap Team
- Bootstrap Icons
- DataTables
- Comunidad de desarrolladores web
