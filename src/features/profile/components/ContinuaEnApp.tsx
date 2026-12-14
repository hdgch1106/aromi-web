import { APP_ENLACE, SITIO_URL } from "@/lib/config";

// Invita a seguir en la app, que es el objetivo de la página
export default function ContinuaEnApp({ nickname }: { nickname: string }) {
  return (
    <section>
      <h2>Continúa en Aromi.</h2>
      <p className="resumen">Explora la colección que comparte y sigue este perfil desde la app.</p>
      <div className="acciones">
        <a className="boton" href={`${APP_ENLACE}/u/${encodeURIComponent(nickname)}`}>
          Ver perfil en Aromi
        </a>
        <a className="boton secundario" href={`${SITIO_URL}/#lanzamiento`}>
          No tengo la app
        </a>
      </div>
    </section>
  );
}
