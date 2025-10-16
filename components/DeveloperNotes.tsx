
import React from 'react';

export const DeveloperNotes: React.FC = () => {
  return (
    <>
      {/*
      =====================================================================
      == NOTAS PARA EL DESARROLLADOR Y PROPIETARIO DEL SITIO
      =====================================================================

      ** RECORDATORIO DE CUMPLIMIENTO Y TONO **
      El sitio NUNCA debe incluir desnudez explícita, actos sexuales o invitaciones a servicios sexuales.
      Todas las imágenes deben ser artísticas y terapéuticas (espaldas, hombros, manos, texturas naturales).
      El texto público debe enfatizar BIENESTAR, TERAPIA y CONSENTIMIENTO para minimizar el riesgo con
      el hosting y los procesadores de pago.

      =====================================================================
      == GUÍA DE DESPLIEGUE Y HOSTING (HOSTINGER)
      =====================================================================

      1.  **Hosting Recomendado:** Hostinger (www.hostinger.com) es una excelente opción por su balance
          entre precio, rendimiento y facilidad de uso para sitios estáticos como este.
      2.  **Dominio:**
          - Elige un dominio .com. Ej: `masajesmaritzaponce.com` o `bienestarmetetec.com`.
          - **EVITA** TLDs (extensiones de dominio) como .sex, .adult, .sexy, etc. Estos son marcados
            automáticamente como contenido para adultos y pueden ser bloqueados.
      3.  **Despliegue (Deploy):**
          - Este proyecto es una aplicación React. Para desplegarla, primero debes "compilarla".
          - Abre una terminal en la carpeta del proyecto y ejecuta `npm install` y luego `npm run build`.
          - Esto creará una carpeta `dist` o `build` con los archivos estáticos (HTML, CSS, JS).
          - Sube el CONTENIDO de esa carpeta `dist` al directorio `public_html` de tu cuenta de Hostinger
            usando su Administrador de Archivos o un cliente FTP.
      
      =====================================================================
      == ESTRATEGIA SEO Y CONTENIDO
      =====================================================================

      **Palabras Clave (Keywords) Recomendadas:**
      - **Primarias (Alto valor):** "masaje tántrico Metepec", "masajes para hombres Metepec", "spa para caballeros Metepec", "masajes terapéuticos Metepec".
      - **Informativas (Para Blog):** "qué es el masaje tántrico", "beneficios del masaje relajante", "tacto consciente", "sanación emocional hombres".
      - **Long-tail (Específicas):** "masaje de espalda para estrés en Metepec", "pedicura para hombre cerca de mí", "masaje profesional y discreto para caballeros".

      **Plan de Contenido (Blog):**
      Se recomienda crear un blog para atraer tráfico orgánico y construir autoridad. Publicar 2-4 artículos al mes.
      
      **Ideas de Títulos para el Blog:**
      1. ¿Qué es el masaje tántrico y cómo ayuda al bienestar masculino?
      2. 3 Ejercicios de respiración que puedes hacer antes y después de tu sesión de masaje.
      3. Los sorprendentes beneficios del tacto consciente para reducir el estrés y la ansiedad.
      4. Guía para tu primera sesión de masaje: qué esperar y cómo prepararte.
      5. Piel renovada: por qué la exfoliación de espalda es el complemento perfecto para tu masaje.

      =====================================================================
      == INTEGRACIONES Y NEGOCIO
      =====================================================================

      **Reservas y Calendario:**
      - Actualmente, el flujo es manual por WhatsApp.
      - Para automatizar, se recomienda integrar (en una fase posterior) con un sistema de reservas como:
        - Acuity Scheduling
        - Mangomint
        - MassageBook
      
      **Procesamiento de Pagos (Depósitos):**
      - Utiliza plataformas establecidas como Stripe o Square.
      - Al configurar tu cuenta, establece la categoría de negocio como "Spa", "Centro de Bienestar" o "Salud y Belleza".
      - En las descripciones de los pagos, usa términos como "terapia holística", "sesión de bienestar" o "reserva de masaje terapéutico" para reducir el riesgo de que tu cuenta sea marcada como de "alto riesgo".

      =====================================================================
      == ARCHIVOS ADICIONALES (robots.txt y sitemap.xml)
      =====================================================================
      
      Crea estos dos archivos en el directorio raíz de tu sitio (`public_html` en Hostinger).

      **Contenido para `robots.txt`:**
      ```
      User-agent: *
      Allow: /
      
      Sitemap: https://www.masajesmaritzaponce.com/sitemap.xml
      ```

      **Contenido para `sitemap.xml` (básico):**
      ```xml
      <?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        <url>
          <loc>https://www.masajesmaritzaponce.com/</loc>
          <lastmod>2023-10-27</lastmod> 
          <priority>1.00</priority>
        </url>
      </urlset>
      ```
      (Nota: actualiza la fecha en `lastmod` cuando hagas cambios importantes).
      
      */}
    </>
  );
};
