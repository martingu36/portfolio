export const siteConfig = {
  // Cambia a true cuando quieras mostrar estas secciones en el portafolio
  features: {
    showProjects: false,
    showCertificates: false,
    showPhone: false, // Oculto por defecto por privacidad en web pública
    showPhoto: false, // Puedes poner true si añades tu foto en /public/avatar.jpg
  },
  defaultLang: 'es' as const,
  availableLangs: ['es'] as const, // Más adelante podrás añadir 'ca', 'en'
};