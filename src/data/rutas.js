export const ruta = (p = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p;
