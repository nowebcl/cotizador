export const SERVICES = {
    web: {
        id: "web",
        label: "Desarrollo web a medida",
        basePrice: 700000,
    },
    app: {
        id: "app",
        label: "Desarrollo app móvil",
        basePrice: 800000,
    },
    ia: {
        id: "ia",
        label: "Automatización agente IA",
        basePrice: 500000,
    },
    seo: {
        id: "seo",
        label: "Consultoría SEO avanzada",
        basePrice: 400000, // Base mensual para SEO
    },
} as const;

export type ServiceId = keyof typeof SERVICES;

export const OPTIONS = {
    web: {
        tipo_proyecto: [
            { id: "landing", label: "Landing / sitio simple", price: 0 },
            { id: "corporativo", label: "Sitio corporativo (multi-sección)", price: 250000 },
            { id: "ecommerce", label: "E-commerce (catálogo + carrito + checkout)", price: 900000 },
        ],
        disponibilidad: [
            { id: "estandar", label: "Estándar", price: 0 },
            { id: "monitoreo", label: "24/7 con monitoreo básico", price: 180000 },
            { id: "alta_disponibilidad", label: "Alta disponibilidad + hardening + SLA", price: 450000 },
        ],
        funcionalidades: [
            { id: "cms", label: "CMS autoadministrable", price: 220000 },
            { id: "idioma", label: "Multi-idioma", price: 160000 },
            { id: "roles", label: "Login/roles (área clientes)", price: 300000 },
            { id: "pagos", label: "Integración pagos", price: 200000 },
            { id: "crm", label: "Integración CRM / API", price: 250000 },
            { id: "performance", label: "Performance/Core Web Vitals", price: 150000 },
            { id: "seo_tecnico", label: "SEO técnico inicial", price: 120000 },
        ],
        mantenimiento: [
            { id: "ninguno", label: "Sin mantenimiento", price: 0 },
            { id: "basico", label: "Básico", price: 100000 },
            { id: "estandar", label: "Estándar", price: 200000 },
            { id: "premium", label: "Premium 24/7", price: 400000 },
        ],
    },
    app: {
        plataforma: [
            { id: "android", label: "Solo Android", price: 0 },
            { id: "ios", label: "Solo iOS", price: 150000 },
            { id: "multi", label: "Android + iOS (multisistema)", price: 650000 },
        ],
        nivel: [
            { id: "mvp", label: "MVP", multiplier: 1.0 },
            { id: "estandar", label: "Estándar", multiplier: 1.25 },
            { id: "pro", label: "Pro", multiplier: 1.5 },
        ],
        funcionalidades: [
            { id: "auth", label: "Autenticación (email + G/A)", price: 250000 },
            { id: "push", label: "Notificaciones push", price: 180000 },
            { id: "pagos", label: "Pagos (pasarela / suscripción)", price: 300000 },
            { id: "offline", label: "Modo offline", price: 250000 },
            { id: "geo", label: "Geolocalización/mapas", price: 220000 },
            { id: "chat", label: "Chat/soporte in-app", price: 200000 },
            { id: "admin", label: "Panel admin web básico", price: 450000 },
            { id: "tiendas", label: "Publicación en tiendas", price: 150000 },
        ],
        mantenimiento: [
            { id: "ninguno", label: "Sin mantenimiento", price: 0 },
            { id: "basico", label: "Básico", price: 150000 },
            { id: "estandar", label: "Estándar", price: 250000 },
            { id: "premium", label: "Premium", price: 400000 },
        ],
    },
    ia: {
        tipo_agente: [
            { id: "faq", label: "FAQ simple (sin integraciones)", price: 0 },
            { id: "ventas", label: "Ventas / calificación leads", price: 350000 },
            { id: "avanzado", label: "Avanzado (RAG + multi-canal)", price: 900000 },
        ],
        canales: [
            { id: "web", label: "Web chat", price: 0 },
            { id: "whatsapp", label: "WhatsApp", price: 250000 },
            { id: "instagram", label: "Instagram DM", price: 250000 },
            { id: "email", label: "Email", price: 150000 },
        ],
        integraciones: [
            { id: "sheets", label: "Google Sheets / Airtable", price: 180000 },
            { id: "crm", label: "CRM (HubSpot/Zoho)", price: 320000 },
            { id: "erp", label: "ERP / Inventario / Propio", price: 450000 },
        ],
        conocimiento: [
            { id: "bajo", label: "Hasta 20 documentos/URLs", price: 150000 },
            { id: "medio", label: "20–100 documentos", price: 300000 },
            { id: "alto", label: "+100 documentos", price: 500000 },
        ],
        seguridad: [
            { id: "basica", label: "Logs + roles + trazabilidad básica", price: 250000 },
        ],
        operacion: [
            { id: "ninguna", label: "Sin operación", price: 0 },
            { id: "basica", label: "Básica", price: 60000 },
            { id: "estandar", label: "Estándar", price: 150000 },
            { id: "avanzada", label: "Avanzada", price: 300000 },
        ],
    },
    seo: {
        tipo_sitio: [
            { id: "landing", label: "Landing / local", price: 0 },
            { id: "corporativo", label: "Sitio corporativo/nacional", price: 200000 },
            { id: "ecommerce", label: "E-commerce", price: 700000 },
        ],
        competencia: [
            { id: "baja", label: "Baja", price: 0 },
            { id: "media", label: "Media", price: 150000 },
            { id: "alta", label: "Alta", price: 300000 },
        ],
        contenido: [
            { id: "0", label: "0 artículos", price: 0 },
            { id: "2", label: "2 artículos", price: 180000 },
            { id: "4", label: "4 artículos", price: 320000 },
            { id: "8", label: "8 artículos", price: 600000 },
        ],
        linkbuilding: [
            { id: "ninguno", label: "Ninguno", price: 0 },
            { id: "basico", label: "Básico", price: 200000 },
            { id: "pro", label: "Pro", price: 450000 },
        ],
        setup: [
            { id: "auditoria", label: "Auditoría técnica profunda (one-time)", price: 250000 },
            { id: "implementacion", label: "Implementación técnica (one-time)", price: 350000 },
        ],
    },
} as const;
