# Estudio Nueve - Portal Digital Integral

![App Preview](https://imgix.cosmicjs.com/5b9e13d0-b45d-11f0-84b8-c1eed342c5b6-photo-1460925895917-afdab827c52f-1761697350851.jpg?w=1200&h=300&fit=crop&auto=format,compress)

Una plataforma digital integral que unifica servicios de Community Manager, Desarrollo Web y Sistemas POS. Incluye un sitio web público profesional y un portal privado para que los clientes accedan a sus reportes, proyectos y documentación.

## ✨ Features

- 🏠 **Sitio Web Público** - Landing page moderna con información de servicios
- 🔐 **Portal de Cliente** - Dashboard personalizado según servicios contratados
- 📊 **Gestión de Reportes** - Visualización de reportes mensuales en PDF
- 📱 **Responsive Design** - Optimizado para todos los dispositivos
- 🎨 **UI Moderna** - Diseño profesional con Tailwind CSS
- ⚡ **Next.js 16** - App Router para rendimiento óptimo
- 🚀 **TypeScript** - Tipado estricto para mayor confiabilidad
- 📦 **Cosmic CMS** - Gestión de contenido dinámica y fácil

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69015d25271316ad9f4cb7b0&clone_repository=690161e4271316ad9f4cb80d)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Estructura del Portal y Sitio Web
Aquí tienes una estructura detallada y lógica para estudionueve.com:
>
> 1. Página de Inicio (Home)
>
> Headline: Algo como "Potencia tu Presencia Digital. Todo en Uno." o "Estudio Nueve: Donde tu Negocio Crece en Línea."
>
> Breve explicación: "Somos tu plataforma integral para Community Manager, Páginas Web y Sistemas de Punto de Venta. Accede a tus proyectos y reportes en un solo lugar."
>
> Tres grandes botones/iconos: "Community Manager", "Desarrollo Web", "Puntos de Venta". Cada uno enlaza a su respectiva sección.
>
> Llamado a la acción (CTA) principal: "Acceder a Mi Portal" (lleva al login) y "Solicitar una Demo" (para leads nuevos).
>
> 2. Sección de Servicios (Detalle de lo que vendes)
>
> Community Manager:
>
> Gestión de Redes (Facebook, Instagram, etc.)
>
> Creación de Contenido y Calendarios.
>
> Informes Mensuales de Rendimiento (aquí se vincula con el portal privado).
>
> Estrategia de Marca.
>
> Páginas Web:
>
> Diseño y Desarrollo a Medida.
>
> Sitios con Panel de Administración.
>
> Landing Pages.
>
> Hosting y Mantenimiento (servicio recurrente).
>
> Puntos de Venta (POS):
>
> Sistema para gestionar ventas, inventario y clientes.
>
> Integración con terminales de pago.
>
> Capacitación y Soporte.
>
> 3. El "Portal del Cliente" (El corazón del sistema)
>
> Acceso: En la esquina superior derecha de todo el sitio, un botón claro de "Cliente Login" o "Acceder".
>
> Una vez dentro, el cliente vería un Dashboard con:
>
> Bienvenida con su nombre.
>
> Módulos o Pestañas según los servicios contratados:
>
> Módulo CM: Aquí encontraría los reportes mensuales en PDF, el calendario de contenido aprobado para el mes, maybe una galería con los gráficos que se publicaron.
>
> Módulo Web: Enlaces a su sitio en vivo, acceso (si aplica) a un staging para ver avances, tickets para solicitar cambios menores, estado de su hosting.
>
> Módulo POS: Enlace a su sistema POS (si es web-based), manuales de usuario, tickets de soporte técnico.
>
> Sección Central de Comunicación: Un muro o bandeja de mensajes donde tú, como administrador, puedes poner anuncios ("Este mes trabajaremos en...", "Nuevas funcionalidades disponibles").
>
> Sistema de Tickets/ Soporte: Un lugar unificado para que el cliente reporte problemas o solicite cambios, independientemente del servicio.
>
> 4. Sobre Nosotros / Estudio Nueve
>
> Cuenta la historia. "¿Por qué Nueve?" (usa el significado que elijas).
>
> Habla de tu filosofía de trabajo: integral, transparente (el portal demuestra esto), orientada a resultados.
>
> 5. Blog / Recursos
>
> Fundamental para SEO. Escribe sobre "Cómo mejorar tus ventas con un POS", "Qué debe tener tu página web en 2024", "5 Errores de Community Manager que debes evitar". Atraes tráfico y te posicionas como experto.
>
> 6. Contacto
>
> Formulario simple. También repite los enlaces a las redes sociales."

### Code Generation Prompt

> "Based on the content model I created for the portal structure above, now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🛠️ Technologies

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic CMS** - Headless CMS for content management
- **React 19** - Latest React features
- **Bun** - Fast JavaScript runtime

## 📋 Prerequisites

- Bun installed on your system
- A Cosmic account with bucket credentials
- Node.js 18+ (for compatibility)

## 🚀 Getting Started

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env.local` file in the root directory:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 Cosmic SDK Examples

### Fetching Pages

```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: pages } = await cosmic.objects
  .find({ type: 'pages' })
  .props(['title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Clients with Portal Access

```typescript
const { objects: clients } = await cosmic.objects
  .find({ 
    type: 'clients',
    'metadata.portal_access': true
  })
  .props(['title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Client Reports

```typescript
const { objects: reports } = await cosmic.objects
  .find({ 
    type: 'client-reports',
    'metadata.client': clientId
  })
  .props(['title', 'slug', 'metadata'])
  .depth(1)
```

## 🌐 Cosmic CMS Integration

This application uses Cosmic CMS with the following Object Types:

### Pages
- **page_title** - Título de la página
- **hero_headline** - Titular del hero
- **hero_description** - Descripción del hero
- **content** - Contenido HTML
- **featured_image** - Imagen destacada
- **seo_title** - Título SEO
- **seo_description** - Descripción SEO

### Clients
- **client_name** - Nombre del cliente
- **company_name** - Nombre de la empresa
- **email** - Email del cliente
- **phone** - Teléfono
- **active_services** - Servicios activos (checkboxes)
- **portal_access** - Acceso al portal (switch)
- **client_logo** - Logo del cliente
- **notes** - Notas internas

### Client Reports
- **report_title** - Título del reporte
- **client** - Cliente relacionado (object metafield)
- **service_type** - Tipo de servicio (select-dropdown: cm, web, pos)
- **report_month** - Mes del reporte (date)
- **report_pdf** - PDF del reporte (file)
- **summary** - Resumen (HTML textarea)
- **status** - Estado (select-dropdown: draft, review, delivered)
- **attachments** - Archivos adjuntos (files)

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard:
   - `COSMIC_BUCKET_SLUG`
   - `COSMIC_READ_KEY`
   - `COSMIC_WRITE_KEY`
4. Deploy!

### Environment Variables

Make sure to set these in your deployment platform:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## 📱 Features Breakdown

### Public Website
- **Home Page** - Hero section with service cards and CTAs
- **Services Section** - Detailed information about CM, Web, and POS services
- **About Page** - Company philosophy and team information
- **Contact Form** - Easy contact submission (to be implemented)

### Client Portal
- **Authentication** - Secure client login (simplified for demo)
- **Dashboard** - Personalized view based on active services
- **Reports Module** - Monthly reports filtered by service type
- **Service-Specific Content** - CM, Web, and POS modules with relevant information

### Admin Features (Future)
- Client management
- Report upload and management
- Announcement system
- Support ticket system

## 🎨 Design System

- **Primary Color**: Blue (#3B82F6)
- **Secondary Color**: Indigo (#6366F1)
- **Accent Color**: Green (#10B981)
- **Font**: Inter (system font fallback)
- **Spacing**: Consistent 8px grid system
- **Breakpoints**: Mobile-first responsive design

## 📄 License

This project is built with Cosmic CMS and Next.js. Check respective licenses for usage terms.

<!-- README_END -->