// Capa mínima que alimenta los dashboards con archivos JSON locales.
// Uso: dash.init({fuente: 'archivo.json', ...}) después de los scripts del dashboard.
(function () {
  const datos = {}, calculos = {}, oyentes = [];
  const espera = { status: 'loading', data: [] };
  window.dash = {
    omitir: new Set(),
    calc(id, def) { calculos[id] = def; },
    onData(fn) { oyentes.push(fn); fn(); },
    data(id) {
      if (dash.omitir.has(id)) return espera;
      if (datos[id]) return datos[id];
      const c = calculos[id];
      if (!c) return espera;
      const entradas = c.inputs.map((i) => dash.data(i));
      if (entradas.some((e) => e.status !== 'ok')) return espera;
      return (datos[id] = { status: 'ok', data: c.fn(...entradas.map((e) => e.data)) });
    },
    async init(fuentes) {
      await Promise.all(Object.entries(fuentes).map(async ([id, url]) => {
        const r = await fetch(url);
        if (!r.ok) throw new Error(url + ' ' + r.status);
        datos[id] = { status: 'ok', data: await r.json() };
      }));
      oyentes.forEach((fn) => fn());
    },
  };
})();
