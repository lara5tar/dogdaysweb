/**
 * Interfaces para datos de servicios
 */
export interface Service {
    id: number;
    title: string;
    description: string;
    icon: string;
}

/**
 * Interfaces para propiedades de componentes
 */
export interface HeroProps {
    title?: string;
    description?: string;
    primaryCta?: string;
    secondaryCta?: string;
}

export interface ServiceCardProps {
    service: Service;
}

export interface ServicesSectionProps {
    title?: string;
    services: Service[];
}

export interface CtaSectionProps {
    title?: string;
    description?: string;
    buttonText?: string;
    buttonUrl?: string;
}