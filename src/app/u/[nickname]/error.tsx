"use client"; // Obligatorio: el botón de reintentar necesita el navegador

// Next la muestra sola si la página lanza un error
export default function ErrorPerfil({ retry }: { error: Error; retry: () => void }) {
  return (
    <main>
      <h1>Algo salió mal</h1>
      <p className="resumen">No pudimos cargar el perfil.</p>
      <button onClick={() => retry()}>Reintentar</button>
    </main>
  );
}
