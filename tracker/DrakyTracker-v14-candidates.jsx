import { useState, useEffect } from "react";

const PHASES = [
  {
    id: "fase1",
    title: "Fase 1 — Base VM",
    cost: "Gratis",
    tasks: [
      { id: "t1", label: "VM Ubuntu 26.04 creada en VirtualBox" },
      { id: "t2", label: "Sistema actualizado (apt update && upgrade)" },
      { id: "t3", label: "Docker + Docker Compose instalados" },
      { id: "t4", label: "Tailscale instalado y conectado" },
      { id: "t5", label: "Ollama instalado y configurado en 0.0.0.0:11434" },
      { id: "t6", label: "Modelo llama3.2:3B importado desde HuggingFace" },
      { id: "t7", label: "Open WebUI instalado y conectado a Ollama" },
      { id: "t8", label: "Personalidad Draky configurada en Open WebUI" },
      { id: "t9", label: "SSH desde Termux funcionando" },
      { id: "t10", label: "API DeepSeek V4 Flash conectada (principal)" },
      { id: "t11", label: "API Groq conectada (respaldo gratuito)" },
      { id: "t12", label: "5 modos creados en Open WebUI (RÚNICO/FULMÍNEO/ÍGNEO/ARCANO/ETÉREO)" },
      { id: "t13", label: "Prompts corregidos — Draky se dirige al usuario por su nombre" },
      { id: "t14", label: "API Keys en variables de entorno (.env seguro)" },
      { id: "t15", label: "Tailscale Funnel configurado (acceso público sin abrir puertos)" },
      { id: "t15b", label: "Regla de personalidad: no validar por defecto — decir errores y proponer camino simple" },
    ]
  },
  {
    id: "fase1b",
    title: "Fase 1B — Hermes Agent + Personalidad",
    cost: "Gratis",
    tasks: [
      { id: "t16", label: "Hermes Agent instalado con Docker (tras SSD 2TB)" },
      { id: "t17", label: "Hermes configurado con DeepSeek API" },
      { id: "t18", label: "SOUL.md de Draky creado en GitHub (personalidad persistente)" },
      { id: "t19", label: "MEMORY.md creado (memoria largo plazo curada)" },
      { id: "t20", label: "Archivos memory/YYYY-MM-DD.md (memoria corto plazo diaria)" },
      { id: "t21", label: "WhatsApp conectado via Hermes Agent (uso personal)" },
      { id: "t22", label: "Telegram bot configurado (uso público y notificaciones)" },
      { id: "t23", label: "Skills de Hermes activos: web-search, tailscale, github, smart-home" },
      { id: "t24", label: "Comando /titanicwing implementado (modo IA estándar neutro)" },
      { id: "t25", label: "Comando /draky para volver al modo dragón" },
      { id: "t26", label: "Recuperación ante desastres: clonar repo restaura Draky completo" },
    ]
  },
  {
    id: "fase2",
    title: "Fase 2 — Lovable Frontend + SEO",
    cost: "Gratis",
    tasks: [
      { id: "t27", label: "Bug dropdown /chat arreglado (z-index:9999 portal)" },
      { id: "t28", label: "Bug sidebar arreglado (chat no se superpone al panel lateral)" },
      { id: "t29", label: "Chat rediseñado estilo IA profesional (sin dragón, fondo estacional)" },
      { id: "t30", label: "Selector de 5 modos RÚNICO/FULMÍNEO/ÍGNEO/ARCANO/ETÉREO en /chat" },
      { id: "t31", label: "Draky usa nombre del usuario autenticado via Supabase" },
      { id: "t32", label: "Botón configuración ⚙️ para conectar Open WebUI backend" },
      { id: "t33", label: "Historial de conversaciones persistente (todos los planes)" },
      { id: "t34", label: "Login funcional con Supabase Auth" },
      { id: "t35", label: "Pricing actualizado (Free/Personal/Gamer/Pro/Business)" },
      { id: "t36", label: "Lovable conectado a Open WebUI backend real" },
      { id: "t36f", label: "Eliminar métricas falsas (40+ países, 12k conversaciones/día)" },
      { id: "t36g", label: "Eliminar empresas inventadas de 'Confían en Draky'" },
      { id: "t36h", label: "Arreglar link API del navbar (apunta a github.com genérico)" },
      { id: "t36i", label: "Eliminar link /blog que da 404" },
      { id: "t36j", label: "Ocultar badge 'Edit with Lovable' en producción" },
      { id: "t36k", label: "Crear páginas /privacidad y /terminos (GDPR España)" },
      { id: "t36n", label: "Sección beta honesta reemplazando mapa/estadísticas falsas" },
      { id: "t36p", label: "Página 404 personalizada con Draky confundido y botón volver" },
      { id: "t36q", label: "Imagen OG 1200x630 para redes sociales añadida al head" },
      { id: "t36r", label: "Canonical tags en todas las páginas" },
      { id: "t36s", label: "Atributo lang='es' en tag HTML" },
      { id: "t36t", label: "Alt descriptivo en todas las imágenes de la web" },
      { id: "t36u", label: "Schema.org JSON-LD de SoftwareApplication en el head" },
      { id: "t36v", label: "Archivo /robots.txt permitiendo GPTBot y ClaudeBot" },
      { id: "t36w", label: "Archivo /llms.txt con descripción de Draky para IAs" },
      { id: "t36x", label: "Sitemap XML generado y enviado a Google Search Console" },
      { id: "t36y", label: "H1 único por página — revisar jerarquía de encabezados" },
      { id: "t36z", label: "Desactivar sourcemaps en producción" },
      { id: "t36aa", label: "Depurar errores de consola" },
      { id: "t36ab", label: "Optimizar bundle JS (code splitting, lazy loading)" },
    ]
  },
  {
    id: "fase2b",
    title: "Fase 2B — Diseño Premium y UX",
    cost: "Gratis",
    tasks: [
      { id: "t37", label: "Preloader animado ('Draky...' en negro → transición a web)" },
      { id: "t38", label: "Título DRAKY con CSS image text effect (llamas/escamas en letras)" },
      { id: "t39", label: "Navbar con vídeo de fondo en loop (partículas dracónicas)" },
      { id: "t40", label: "Card border animation en los 5 modos (conic-gradient giratorio)" },
      { id: "t41", label: "Smooth scroll en toda la web" },
      { id: "t42", label: "Floating label animation en formularios login/registro" },
      { id: "t43", label: "Password strength indicator en registro" },
      { id: "t44", label: "Animated social cards en footer (Discord, Twitter, GitHub)" },
      { id: "t45", label: "Landing page mejorada (FAQ, cómo funciona, animaciones entrada)" },
      { id: "t46", label: "Emil Kowalski animations (microanimaciones y transiciones botones)" },
      { id: "t47", label: "Impeccable Design + Taste Skill aplicados" },
    ]
  },
  {
    id: "fase2c",
    title: "Fase 2C — Diseño 3D + Logo",
    cost: "Gratis",
    tasks: [
      { id: "t48", label: "Dragón Draky modelado en 3D con Spline (reemplaza PNGs)" },
      { id: "t49", label: "4 outfits estacionales del dragón en Spline" },
      { id: "t50", label: "Theatre.js para animaciones cinematográficas" },
      { id: "t51", label: "Visor Three.js en Lovable para mostrar modelos 3D interactivos" },
      { id: "t52", label: "Logo oficial de Draky definido (escudo + dragón geométrico + núcleo cian)" },
      { id: "t53", label: "Favicon, logo app y logo web unificados con el diseño oficial" },
      { id: "t54", label: "Avatar/personaje Draky oficial aplicado en toda la web" },
    ]
  },
  {
    id: "fase2d",
    title: "Fase 2D — Seguridad Web",
    cost: "Gratis",
    tasks: [
      { id: "t55", label: "CORS configurado (solo dominios autorizados)" },
      { id: "t56", label: "Helmet instalado (cabeceras HTTP seguras)" },
      { id: "t57", label: "Zod configurado para validación de datos" },
      { id: "t58", label: "CSRF Protection activada" },
      { id: "t59", label: "Sanitización de inputs (anti SQL injection y prompt injection)" },
      { id: "t60", label: "Rate limiting Lovable (20 mensajes/minuto por usuario)" },
      { id: "t61", label: "Cloudflare Turnstile CAPTCHA para tráfico sospechoso" },
      { id: "t62", label: "API Keys nunca expuestas en frontend (siempre via backend)" },
      { id: "t63", label: "Infisical o Doppler para gestión segura de secretos en VPS" },
    ]
  },
  {
    id: "fase3",
    title: "Fase 3 — Memoria Persistente",
    cost: "Gratis",
    tasks: [
      { id: "t64", label: "Honcho instalado (PostgreSQL + pgvector + Redis)" },
      { id: "t65", label: "Honcho UI instalado para gestión visual de memoria" },
      { id: "t66", label: "Gemini API configurada para Honcho" },
      { id: "t67", label: "Gemini API gratuita configurada (análisis de vídeo)" },
      { id: "t68", label: "Workspaces Honcho creados (draky, adri, test)" },
      { id: "t69", label: "RAG con ChromaDB configurado" },
      { id: "t70", label: "Backup automático GitHub draky-backup (cron horas muertas)" },
      { id: "t71", label: "Script recuperación ante desastres desde GitHub" },
      { id: "t72", label: "Script auto-actualización activo" },
      { id: "t73", label: "Qwen2.5:14b descargado (tras SSD 2TB)" },
    ]
  },
  {
    id: "fase4",
    title: "Fase 4 — Infraestructura y Monitorización",
    cost: "Gratis",
    tasks: [
      { id: "t74", label: "Nginx configurado como proxy inverso" },
      { id: "t75", label: "Hub Dashboard creado (panel estado de todos los servicios)" },
      { id: "t76", label: "Prometheus + Grafana instalados" },
      { id: "t77", label: "cAdvisor + Node Exporter instalados" },
      { id: "t78", label: "Informe diario de salud del sistema por Telegram/WhatsApp" },
      { id: "t79", label: "Heartbeat cada 6 horas (Draky confirma que sigue vivo)" },
      { id: "t80", label: "SearXNG instalado (buscador privado propio)" },
      { id: "t81", label: "n8n instalado para automatizaciones" },
    ]
  },
  {
    id: "fase5",
    title: "Fase 5 — Agente e Investigación",
    cost: "Gratis",
    tasks: [
      { id: "t82", label: "Open WebUI Tools activado (agente tipo Claude Code)" },
      { id: "t83", label: "Investigador autónomo configurado" },
      { id: "t84", label: "Control básico del PC habilitado" },
      { id: "t85", label: "MCP servers conectados a Hermes" },
      { id: "t86", label: "Subagentes: hasta 3 simultáneos para trabajo paralelo" },
    ]
  },
  {
    id: "fase6",
    title: "Fase 6 — Voz, Visión, Imágenes y Antivirus",
    cost: "Gratis",
    tasks: [
      { id: "t87", label: "Kokoro TTS instalado (voz personalizada de dragón)" },
      { id: "t88", label: "Whisper large-v3 instalado (reconocimiento de voz)" },
      { id: "t89", label: "Modo voz adaptado de FathMakes Mark-XXXX con Gemini API" },
      { id: "t90", label: "LLaVA 1.6 instalado (modo ETÉREO — visión)" },
      { id: "t91", label: "ComfyUI + SDXL instalado (generación de imágenes)" },
      { id: "t92", label: "CogVideoX instalado (generación de vídeo)" },
      { id: "t93", label: "TripoSR instalado (generación de modelos 3D desde texto)" },
      { id: "t94", label: "VirusTotal API integrada" },
      { id: "t95", label: "HaveIBeenPwned API (monitor filtraciones)" },
      { id: "t96", label: "URLScan.io + AbuseIPDB APIs integradas" },
      { id: "t97", label: "Alertas antivirus por WhatsApp/Telegram activas" },
      { id: "t98", label: "Monitor antivirus en tiempo real con Hermes Agent" },
      { id: "t99", label: "Interfaz HUD tipo JARVIS al estilo dracónico (runas, partículas, radar)" },
      { id: "t100", label: "HUD activado automáticamente al usar modo voz" },
    ]
  },
  {
    id: "fase7",
    title: "Fase 7 — Integraciones personales y Gaming",
    cost: "Gratis",
    tasks: [
      { id: "t101", label: "Dashboard diario inteligente en Lovable" },
      { id: "t102", label: "Stats de juegos en tiempo real (Fortnite, Marvel Rivals)" },
      { id: "t103", label: "Widget móvil Android via Tailscale" },
      { id: "t104", label: "Cron jobs: resumen diario, heartbeat, alertas" },
      { id: "t105", label: "Home Assistant integrado (domótica)" },
    ]
  },
  {
    id: "fase8",
    title: "Fase 8 — Servidores Minecraft + Crossplay",
    cost: "Gratis",
    tasks: [
      { id: "t106", label: "Gestión de servidores Minecraft por WhatsApp/Telegram/chat" },
      { id: "t107", label: "Instalación automática de plugins/mods (Paper, Spigot, Forge, Fabric)" },
      { id: "t108", label: "GeyserMC instalado automáticamente (puente Java↔Bedrock)" },
      { id: "t109", label: "Floodgate instalado (cuentas Bedrock sin cuenta Java)" },
      { id: "t110", label: "Crossplay activo: PC + móvil + consola" },
      { id: "t111", label: "Backups automáticos de servidores Minecraft" },
      { id: "t112", label: "Panel de gestión de servidores en Lovable" },
      { id: "t113", label: "Monitor de estado y consola integrada en la web" },
    ]
  },
  {
    id: "fase9",
    title: "Fase 9 — VPS 24/7 + Dokploy + Anti-DDoS",
    cost: "~9-10€/mes",
    tasks: [
      { id: "t114", label: "SSD 2TB comprado e instalado" },
      { id: "t115", label: "Dual boot: Windows 11 + CachyOS KDE Plasma en SSD 2TB" },
      { id: "t116", label: "VM Draky migrada a partición CachyOS del SSD 2TB" },
      { id: "t117", label: "VPS Hetzner CX32 contratado (~7.69€/mes)" },
      { id: "t118", label: "Dokploy instalado en VPS" },
      { id: "t119", label: "Open WebUI desplegado via Dokploy" },
      { id: "t120", label: "Hermes Agent desplegado via Dokploy" },
      { id: "t121", label: "Honcho desplegado via Dokploy" },
      { id: "t122", label: "n8n desplegado via Dokploy" },
      { id: "t123", label: "SSL automático para draky.app via Dokploy" },
      { id: "t124", label: "Proxy inverso automático via Dokploy" },
      { id: "t125", label: "Rate limiting Nginx (100 peticiones/minuto por IP)" },
      { id: "t126", label: "Fail2ban instalado" },
      { id: "t127", label: "API Gateway configurado" },
      { id: "t128", label: "Circuit Breaker implementado" },
      { id: "t129", label: "Draky activo 24/7 — backups en horas muertas sin PC encendido" },
      { id: "t130", label: "Lovable conectado al VPS permanentemente" },
    ]
  },
  {
    id: "fase10",
    title: "Fase 10 — Preparación para el mercado",
    cost: "Variable",
    tasks: [
      { id: "t131", label: "GitGuardian: escaneo de API keys expuestas" },
      { id: "t132", label: "Checkvibe: verificar endpoints sin autenticación" },
      { id: "t133", label: "SQLmap: pruebas de inyección SQL" },
      { id: "t134", label: "Política de privacidad GDPR redactada" },
      { id: "t135", label: "Términos de uso redactados" },
      { id: "t136", label: "Telegram reemplaza WhatsApp en el producto público" },
      { id: "t137", label: "Planes Free/Gamer/Pro/Business implementados en Lovable" },
      { id: "t138", label: "Sistema de pagos integrado (Stripe)" },
      { id: "t139", label: "Dominio propio configurado (draky.app)" },
      { id: "t140", label: "Autenticación centralizada (Authelia o Authentik)" },
      { id: "t141", label: "Beta cerrada de 1 año con invitaciones manuales (Supabase Auth)" },
      { id: "t142", label: "Estrategia de lanzamiento: TikTok, Instagram, Product Hunt" },
      { id: "t143", label: "Programa de referidos implementado" },
      { id: "t144", label: "No usar AdSense (monetización solo por planes de pago)" },
    ]
  },
  {
    id: "fase11",
    title: "Fase 11 — Independización del stack",
    cost: "Gratis",
    tasks: [
      { id: "t145", label: "Draky reemplaza n8n con scripts Python propios" },
      { id: "t146", label: "Draky reemplaza rate limiting con middleware FastAPI propio" },
      { id: "t147", label: "Draky reemplaza SearXNG con scraper Python propio" },
      { id: "t148", label: "Draky construye su propio backend FastAPI" },
      { id: "t149", label: "Draky construye su propio sistema auth JWT" },
      { id: "t150", label: "Arquitectura DDD modular" },
      { id: "t151", label: "APIs de seguridad reemplazadas con código propio (YARA + pefile)" },
      { id: "t152", label: "Producto listo para mercado con stack 95% independiente" },
    ]
  },
  {
    id: "fase12",
    title: "Fase 12 — Personalización del sistema (proyectos aparte)",
    cost: "Gratis",
    tasks: [
      { id: "t153", label: "GRUB personalizado — tema dragón (morado + dorado)" },
      { id: "t154", label: "Iconos GRUB: dragón para CachyOS, logo Windows para Windows 11" },
      { id: "t155", label: "Spicetify instalado" },
      { id: "t156", label: "Tema Spotify personalizado con colores de Draky" },
      { id: "t157", label: "CSS propio para Spotify (barra, portadas, menús)" },
      { id: "t158", label: "Terminal personalizada con tema Draky (colores morado/dorado)" },
      { id: "t159", label: "Prompt personalizado 'DRAKY >' en terminal" },
      { id: "t160", label: "ASCII art de Draky al abrir la terminal (neofetch)" },
      { id: "t161", label: "KDE tema Catppuccin Mocha aplicado" },
      { id: "t162", label: "Latte Dock + Kvantum + efectos KWin activados" },
    ]
  }
];

const COMPLETED_DEFAULT = [
  "t1","t2","t3","t4","t5","t6","t7","t8",
  "t9","t10","t11","t12","t13","t34","t52","t70"
];


const CANDIDATE_GROUPS = [
  {
    title: "Fases 1 y 5 — Interfaz y agentes",
    items: [
      {
        name: "LibreChat",
        repo: "LibreChat-AI/LibreChat",
        url: "https://github.com/LibreChat-AI/LibreChat",
        license: "MIT",
        note: "Posible alternativa de interfaz a Open WebUI: admite Ollama, MCP, agentes y subagentes. No sustituye automáticamente a Hermes."
      },
      {
        name: "OpenHands",
        repo: "OpenHands/OpenHands",
        url: "https://github.com/OpenHands/OpenHands",
        license: "MIT",
        note: "Agente especializado en desarrollo y tareas de programación. Complemento para el equipo de agentes, no reemplazo del asistente general Dracky."
      },
      {
        name: "AppFlowy",
        repo: "AppFlowy-IO/AppFlowy",
        url: "https://github.com/AppFlowy-IO/AppFlowy",
        license: "AGPL-3.0",
        note: "Wiki visual y espacio de trabajo con IA local mediante Ollama. Solo compensa si necesitamos una interfaz visual adicional; no sustituiría la documentación canónica Markdown/Git."
      }
    ]
  },
  {
    title: "Fase 3 — Memoria persistente y RAG",
    items: [
      {
        name: "Mem0",
        repo: "mem0ai/mem0",
        url: "https://github.com/mem0ai/mem0",
        license: "Apache-2.0",
        note: "Candidato importante: tiene integración documentada con Hermes y puede usar Ollama + Qdrant locales. Comparar con Honcho antes de migrar."
      },
      {
        name: "Cognee",
        repo: "topoteretes/cognee",
        url: "https://github.com/topoteretes/cognee",
        license: "Apache-2.0",
        note: "Memoria basada en grafos y conocimiento; ofrece un flujo local básico sin API key. Evaluar coste de recursos y madurez antes de producción."
      },
      {
        name: "Qdrant",
        repo: "qdrant/qdrant",
        url: "https://github.com/qdrant/qdrant",
        license: "Apache-2.0",
        note: "Alternativa a ChromaDB como base vectorial. Puede combinarse con Mem0; no migrar sin medir recuperación y consumo."
      }
    ]
  },
  {
    title: "Fase 2 — SEO y auditoría web",
    items: [
      {
        name: "SiteOne Crawler",
        repo: "janreges/siteone-crawler",
        url: "https://github.com/janreges/siteone-crawler",
        license: "MIT",
        note: "Auditoría SEO, seguridad, accesibilidad y rendimiento mediante binario local. No requiere API para el rastreo básico."
      },
      {
        name: "SerpBear",
        repo: "towfiqi/serpbear",
        url: "https://github.com/towfiqi/serpbear",
        license: "MIT",
        note: "Seguimiento de posiciones de palabras clave. El proveedor de resultados SERP, proxy o scraping puede tener límites o coste aparte."
      }
    ]
  },
  {
    title: "Fase 4 — Monitorización y automatización",
    items: [
      {
        name: "Beszel",
        repo: "henrygd/beszel",
        url: "https://github.com/henrygd/beszel",
        license: "MIT",
        note: "Monitorización ligera de CPU, RAM, discos, Docker/Podman, GPU y alertas. Puede complementar o cubrir el panel básico de Prometheus/Grafana."
      },
      {
        name: "Activepieces",
        repo: "activepieces/activepieces",
        url: "https://github.com/activepieces/activepieces",
        license: "MIT (core)",
        note: "Alternativa a n8n para automatizaciones. Las funciones Enterprise/Cloud requieren licencia comercial; revisar conectores concretos."
      }
    ]
  },
  {
    title: "Fase 6 — Voz, visión y generación",
    items: [
      {
        name: "Handy",
        repo: "cjpais/Handy",
        url: "https://github.com/cjpais/Handy",
        license: "MIT",
        note: "Dictado local sin nube para escribir en cualquier aplicación. Linux funciona, pero hay incidencias conocidas con ciertas sesiones Wayland/KDE."
      },
      {
        name: "faster-whisper",
        repo: "SYSTRAN/faster-whisper",
        url: "https://github.com/SYSTRAN/faster-whisper",
        license: "MIT",
        note: "Motor de inferencia más eficiente para Whisper; opción para comparar con la instalación prevista en t88. El modelo y la VRAM siguen importando."
      },
      {
        name: "VoiceStudio",
        repo: "debpalash/VoiceStudio",
        url: "https://github.com/debpalash/VoiceStudio",
        license: "AGPL-3.0 (app)",
        note: "Suite local de voz, dictado, transcripción y doblaje. Revisar cada licencia de modelo: el modelo predeterminado OmniVoice es no comercial."
      },
      {
        name: "Chatterbox Multilingual",
        repo: "resemble-ai/chatterbox",
        url: "https://github.com/resemble-ai/chatterbox",
        license: "MIT (código y modelo es-ES)",
        note: "Candidato TTS especialmente interesante: dispone de ajuste dedicado para español de España y variante de portugués de Portugal. Medir GPU, latencia y calidad antes de integrarlo."
      },
      {
        name: "MeloTTS",
        repo: "myshell-ai/MeloTTS",
        url: "https://github.com/myshell-ai/MeloTTS",
        license: "MIT",
        note: "TTS multilingüe con español y ejecución en tiempo real por CPU. Su último push principal es antiguo; usar como comparación ligera, no asumir mantenimiento activo."
      },
      {
        name: "OBS Studio",
        repo: "obsproject/obs-studio",
        url: "https://github.com/obsproject/obs-studio",
        license: "GPL-2.0",
        note: "Alternativa local y open source para grabar demostraciones y tutoriales de Dracky. No ofrece por sí mismo el flujo de enlace compartible de Cap."
      },
      {
        name: "Wan 2.2",
        repo: "Wan-Video/Wan2.2",
        url: "https://github.com/Wan-Video/Wan2.2",
        license: "Apache-2.0 (modelos)",
        note: "Candidato frente a CogVideoX para vídeo. El modelo TI2V-5B genera 720p, pero exige mucha GPU; no asumir que funciona en la RTX 3050 de 8 GB."
      },
      {
        name: "TRELLIS.2",
        repo: "microsoft/TRELLIS.2",
        url: "https://github.com/microsoft/TRELLIS.2",
        license: "MIT",
        note: "Generación de modelos 3D desde imágenes. Requiere al menos 24 GB de VRAM según sus requisitos publicados; no es viable en el PC actual."
      }
    ]
  },
  {
    title: "Fases 6 y 9 — Seguridad",
    items: [
      {
        name: "CrowdSec",
        repo: "crowdsecurity/crowdsec",
        url: "https://github.com/crowdsecurity/crowdsec",
        license: "MIT",
        note: "IDS/IPS y detección de bots basada en logs. Complementa Fail2ban y el firewall; no sustituye protección contra ataques volumétricos."
      },
      {
        name: "ClamAV",
        repo: "Cisco-Talos/clamav",
        url: "https://github.com/Cisco-Talos/clamav",
        license: "GPL-2.0",
        note: "Motor antivirus local para analizar archivos. No es una suite EDR completa ni sustituye VirusTotal."
      }
    ]
  },
  {
    title: "Fase 8 — Servidores Minecraft",
    items: [
      {
        name: "Pterodactyl Panel",
        repo: "pterodactyl/panel",
        url: "https://github.com/pterodactyl/panel",
        license: "MIT",
        note: "Panel maduro para gestionar servidores de Minecraft y otros juegos en contenedores. Puede reducir trabajo de construir toda la gestión desde cero."
      },
      {
        name: "Pelican Panel",
        repo: "pelican/panel",
        url: "https://github.com/pelican/panel",
        license: "AGPL-3.0",
        note: "Alternativa moderna del ecosistema Pterodactyl para servidores de juegos. Comparar compatibilidad de eggs, Wings y licencia."
      }
    ]
  },
  {
    title: "Fases 9 y 10 — Despliegue, usuarios y producto",
    items: [
      {
        name: "Coolify",
        repo: "coollabsio/coolify",
        url: "https://github.com/coollabsio/coolify",
        license: "Apache-2.0",
        note: "Alternativa a Dokploy; autoalojamiento sin cuota de licencia y sin funciones bloqueadas según el proyecto. Comparar antes de migrar."
      },
      {
        name: "Chatwoot",
        repo: "chatwoot/chatwoot",
        url: "https://github.com/chatwoot/chatwoot",
        license: "MIT (core)",
        note: "Bandeja de atención al cliente omnicanal para una futura beta. El directorio Enterprise usa licencia comercial y los canales externos necesitan sus cuentas."
      },
      {
        name: "Authentik",
        repo: "goauthentik/authentik",
        url: "https://github.com/goauthentik/authentik",
        license: "MIT (core)",
        note: "Candidato directo para t140 frente a Authelia. Hay componentes Enterprise con licencia separada."
      },
      {
        name: "Umami",
        repo: "umami-software/umami",
        url: "https://github.com/umami-software/umami",
        license: "MIT",
        note: "Analítica web respetuosa con la privacidad y autoalojable. Complemento opcional para medir uso de draky.app."
      }
    ]
  }
];

export default function DrakyTracker() {
  const [state, setState] = useState({});
  const [notes, setNotes] = useState("");
  const [lastSaved, setLastSaved] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const r = await window.storage.get("draky-v14");
        if (r) setState(JSON.parse(r.value));
        else {
          const def = {};
          COMPLETED_DEFAULT.forEach(id => def[id] = true);
          setState(def);
        }
      } catch {
        const def = {};
        COMPLETED_DEFAULT.forEach(id => def[id] = true);
        setState(def);
      }
      try {
        const n = await window.storage.get("draky-notes-v14");
        if (n) setNotes(n.value);
      } catch {}
      try {
        const ls = await window.storage.get("draky-ls-v14");
        if (ls) setLastSaved(ls.value);
      } catch {}
    }
    load();
  }, []);

  async function toggle(id) {
    const next = { ...state, [id]: !state[id] };
    setState(next);
    try { await window.storage.set("draky-v14", JSON.stringify(next)); } catch {}
  }

  async function saveNotes() {
    const now = new Date().toLocaleString("es-ES");
    try {
      await window.storage.set("draky-notes-v14", notes);
      await window.storage.set("draky-ls-v14", now);
      setLastSaved(now);
    } catch {}
  }

  const totalAll = PHASES.reduce((a, p) => a + p.tasks.length, 0);
  const totalDone = PHASES.reduce((a, p) => a + p.tasks.filter(t => state[t.id]).length, 0);
  const pct = Math.round(totalDone / totalAll * 100);

  return (
    <div style={{ padding: "1.5rem", maxWidth: 700, margin: "0 auto", fontFamily: "system-ui, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#7c3aed", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🐉</div>
        <div>
          <div style={{ fontSize: 20, fontWeight: 600 }}>Proyecto Draky</div>
          <div style={{ fontSize: 13, color: "#888" }}>Tracker v14 — Septiembre 2026 — 12 fases, {totalAll} tareas</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 24 }}>
        {[["Completadas", totalDone], ["Total tareas", totalAll], ["Progreso", pct + "%"]].map(([label, val]) => (
          <div key={label} style={{ background: "#f3f4f6", borderRadius: 10, padding: "12px 16px" }}>
            <div style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>{label}</div>
            <div style={{ fontSize: 24, fontWeight: 600 }}>{val}</div>
          </div>
        ))}
      </div>

      {PHASES.map(phase => {
        const done = phase.tasks.filter(t => state[t.id]).length;
        const total = phase.tasks.length;
        const p = Math.round(done / total * 100);
        const status = done === total ? "Completada" : done > 0 ? "En progreso" : "Pendiente";
        const statusColor = done === total ? "#16a34a" : done > 0 ? "#d97706" : "#6b7280";
        const statusBg = done === total ? "#dcfce7" : done > 0 ? "#fef3c7" : "#f3f4f6";

        return (
          <div key={phase.id} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: 12, padding: "1rem 1.25rem", marginBottom: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <span style={{ flex: 1, fontSize: 15, fontWeight: 500 }}>{phase.title}</span>
              <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 6, background: "#e0e7ff", color: "#4338ca" }}>{phase.cost}</span>
              <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 6, background: statusBg, color: statusColor, fontWeight: 500 }}>{status}</span>
              <span style={{ fontSize: 12, color: "#9ca3af" }}>{done}/{total}</span>
            </div>
            <div style={{ background: "#f3f4f6", borderRadius: 99, height: 6, overflow: "hidden", marginBottom: 10 }}>
              <div style={{ height: "100%", width: p + "%", background: "#16a34a", borderRadius: 99, transition: "width 0.3s" }} />
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {phase.tasks.map((t, i) => (
                <li key={t.id} onClick={() => toggle(t.id)} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "6px 0", borderTop: i === 0 ? "none" : "1px solid #f3f4f6", cursor: "pointer", fontSize: 13, color: "#4b5563" }}>
                  <div style={{ width: 18, height: 18, borderRadius: 4, border: state[t.id] ? "none" : "1.5px solid #d1d5db", background: state[t.id] ? "#16a34a" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                    {state[t.id] && <span style={{ color: "white", fontSize: 12 }}>✓</span>}
                  </div>
                  <span style={{ textDecoration: state[t.id] ? "line-through" : "none", color: state[t.id] ? "#9ca3af" : "#4b5563" }}>{t.label}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}

      <div style={{ marginTop: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 6 }}>Notas del proyecto</div>
        <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Anota aquí donde te quedaste, dudas, próximos pasos..." style={{ width: "100%", boxSizing: "border-box", minHeight: 70, fontSize: 13, padding: 8, borderRadius: 8, border: "1px solid #e5e7eb", resize: "vertical" }} />
        <button onClick={saveNotes} style={{ marginTop: 6, fontSize: 13, padding: "6px 16px", borderRadius: 8, background: "#7c3aed", color: "white", border: "none", cursor: "pointer" }}>Guardar notas</button>
        {lastSaved && <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 4 }}>Guardado: {lastSaved}</div>}
      </div>

      <div style={{ marginTop: 28, paddingTop: 20, borderTop: "2px solid #e5e7eb" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "#f3e8ff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🔎</div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#312e81" }}>Candidatos para investigar</div>
            <div style={{ fontSize: 12, color: "#888" }}>Repositorios open source relacionados con las fases del proyecto</div>
          </div>
        </div>
        <p style={{ fontSize: 12, lineHeight: 1.6, color: "#6b7280", margin: "0 0 14px" }}>
          Esta sección es independiente del progreso de las tareas. Son opciones por evaluar, no instalaciones aprobadas ni sustituciones decididas. El software puede ser gratuito y aun así requerir hardware, alojamiento, API, cuentas de terceros o licencias específicas para sus modelos.
        </p>
        {CANDIDATE_GROUPS.map((group) => (
          <div key={group.title} style={{ marginBottom: 14, border: "1px solid #e5e7eb", borderRadius: 10, padding: "12px 14px", background: "#fff" }}>
            <div style={{ fontSize: 13, fontWeight: 650, color: "#374151", marginBottom: 8 }}>{group.title}</div>
            {group.items.map((item, index) => (
              <div key={item.repo} style={{ padding: "9px 0", borderTop: index === 0 ? "none" : "1px solid #f3f4f6" }}>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 7, marginBottom: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "#111827" }}>{item.name}</span>
                  <span style={{ fontSize: 10, padding: "2px 6px", borderRadius: 5, background: "#f3f4f6", color: "#4b5563" }}>{item.license}</span>
                  <a href={item.url} target="_blank" rel="noreferrer" style={{ fontSize: 11, color: "#6d28d9", textDecoration: "none" }}>GitHub ↗</a>
                </div>
                <div style={{ fontSize: 12, lineHeight: 1.55, color: "#6b7280" }}>{item.note}</div>
              </div>
            ))}
          </div>
        ))}
        <div style={{ fontSize: 11, color: "#9ca3af" }}>
          Revisión inicial: 5 de diciembre de 2026. Consultar la licencia, actividad, requisitos y costes actuales antes de instalar o integrar.
          <div style={{ marginTop: 6 }}><a href="https://github.com/adrianodemoraissames882-del/ai-bridge/blob/main/tracker/CANDIDATES.md" target="_blank" rel="noreferrer" style={{ color: "#6d28d9", textDecoration: "none" }}>Abrir investigación ampliada y condiciones de cada proyecto ↗</a></div>
        </div>
      </div>
    </div>
  );
}
