import type { Service } from '../interfaces';

/**
 * Datos de servicios para la aplicación Dog Days
 * Mantener los datos separados de los componentes UI para facilitar
 * la gestión y reutilización
 */
export const dogServices: Service[] = [
    {
        id: 1,
        title: 'Paseos',
        description: 'Paseos diarios para tu mascota adaptados a sus necesidades de ejercicio',
        icon: '🦮'
    },
    {
        id: 2,
        title: 'Veterinaria',
        description: 'Cuidados médicos profesionales disponibles 24/7',
        icon: '🩺'
    },
    {
        id: 3,
        title: 'Entrenamiento',
        description: 'Clases de obediencia y socialización para perros de todas las edades',
        icon: '🧠'
    },
    {
        id: 4,
        title: 'Peluquería',
        description: 'Servicios de estética y cuidado del pelaje',
        icon: '✂️'
    },
    {
        id: 5,
        title: 'Alimentación',
        description: 'Asesoría nutricional y productos premium',
        icon: '🍖'
    },
    {
        id: 6,
        title: 'Hospedaje',
        description: 'Cuidados personalizados cuando estás de viaje',
        icon: '🏠'
    }
];

/**
 * Configuración de textos para la sección Hero
 */
export const heroContent = {
    title: "Dog Days Web",
    description: "Tu portal canino favorito con todos los servicios que tu mejor amigo necesita",
    primaryCta: "Ver servicios",
    primaryCtaUrl: "/servicios",
    secondaryCta: "Contactar",
    secondaryCtaUrl: "/contacto"
};

/**
 * Configuración de textos para la sección CTA
 */
export const ctaContent = {
    title: "¿Listo para cuidar de tu mejor amigo?",
    description: "Tenemos todo lo que tu mascota necesita para estar feliz y saludable.",
    buttonText: "Comenzar ahora",
    buttonUrl: "/registro"
};