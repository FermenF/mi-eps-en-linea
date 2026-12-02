const fechaHora = new Intl.DateTimeFormat('es-CO', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
});

const soloFecha = new Intl.DateTimeFormat('es-CO', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export function formatearFechaHora(iso: string): string {
  return fechaHora.format(new Date(iso));
}

export function formatearFecha(iso: string): string {
  return soloFecha.format(new Date(iso));
}
