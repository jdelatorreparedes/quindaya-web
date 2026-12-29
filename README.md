# Web de Quindaya

Web de presentación de Quindaya, hecha con [Astro](https://astro.build). Genera páginas HTML estáticas: no hay base de datos, plugins, cookies ni nada que actualizar.

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Correo, titular, NIF y domicilio | `src/data/marca.ts` |
| Cafés: textos, ficha y notas de cata | `src/data/cafes.json` |
| Portada, Nosotros, Contacto y textos legales | `src/pages/` |
| Colores y tipografías | `src/styles/global.css` |
| Imágenes | `public/img/` |
| Direcciones de la antigua tienda | `src/redirecciones.mjs` |

Al disolver Escotogo, S.L., cambia el titular en `src/data/marca.ts`. El aviso legal y la política de privacidad se actualizan solos.

## Verla en tu ordenador

Necesitas Node.js 22.23.4 o posterior.

```
npm install
npm run dev
```

## Publicarla en GitHub Pages

1. Crea en GitHub un repositorio público llamado `quindaya-web`, vacío.
2. Sube a la rama `main` el contenido de esta carpeta, incluida la carpeta `.github`.
3. En el repositorio: Settings > Pages > Build and deployment > Source: **GitHub Actions**.
4. En la pestaña Actions, abre «Publicar en GitHub Pages» y pulsa **Run workflow**. La web queda en `https://TU-USUARIO.github.io/quindaya-web/`.

La primera ejecución, que se lanza sola al subir los archivos, puede fallar porque Pages aún no está activado. Es normal.

A partir de ahí, cada cambio que subas a `main` se publica solo.

## Conectar quindaya.com

Antes: tienda desactivada, copia completa de WordPress hecha y pedidos exportados. Al cambiar el dominio, el panel de WordPress deja de estar en quindaya.com.

1. En GitHub, Settings > Pages > Custom domain: escribe `quindaya.com` y guarda.
2. En las DNS del dominio, sustituye el registro A de `quindaya.com` por estos cuatro:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153` y `185.199.111.153`.
3. Haz que `www` sea un CNAME hacia `TU-USUARIO.github.io`.
4. Si las DNS están en Cloudflare, deja esos registros en «DNS only».
5. No toques los registros del correo: los MX, los TXT y el A de `mail.quindaya.com`.
6. Vuelve a ejecutar la publicación en Actions y, cuando GitHub lo permita, activa «Enforce HTTPS».

## Datos personales

El repositorio es público y conserva el historial de cambios. No subas DNI, domicilios particulares ni contraseñas: aunque los borres después, siguen en el historial.

## Licencias

Las tipografías Formera (NoirBlancRouge) y Prompt (Cadson Demak) tienen licencia SIL Open Font License. La marca, los textos y las fotografías no se ceden.
