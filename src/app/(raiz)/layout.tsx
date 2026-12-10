/**
 * Layout raíz de `/`, que sólo negocia el idioma y redirige a `/<locale>`.
 *
 * Existe porque el `<html>` del sitio ahora es de `[locale]/layout.tsx`, que es el
 * único que sabe en qué idioma está el documento. Antes había un layout raíz común
 * con `<html lang="en">` fijo, y `/es` se declaraba en inglés.
 */
export default function RaizLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
