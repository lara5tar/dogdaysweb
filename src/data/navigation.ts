interface NavLink {
    title: string;
    url: string;
    isButton?: boolean;
}


interface TopNavLink {
    title: string;
    text: string;
    url: string;
    isButton?: boolean;
    icon: string;
}

export const navLinks: NavLink[] = [

    {
        title: "DERMATOLOGÍA",
        url: "/",
    },
    {
        title: "OFTALMOLOGÍA",
        url: "/servicios",
    },

    // {
    //     title: "BAÑO Y PELUQUERÍA",
    //     url: "/servicios",
    // },
    {
        title: "CIRUGÍA",
        url: "/servicios",
    },
    {
        title: "MEDICINA INTERNA",
        url: "/servicios",
    },
    {
        title: "EMERGENCIA",
        url: "/servicios",
    },
    // {
    //     title: "VACUNACIÓN",
    //     url: "/servicios",
    // },
    {
        title: "CASOS CLÍNICOS",
        url: "/casos-clinicos",
    },

];

export const ctaButton: NavLink = {
    title: "CONTÁCTANOS",
    url: "/contacto",
    isButton: true,
};



export const siteInfo = {
    name: "Dog Days",
    logo: "/logo.svg", // Path al logo si hay uno
};

export const topNavLinks: TopNavLink[] = [
    {
        title: "UBICACION",
        text: "Av. Principal 123, Ciudad",
        url: "https://maps.google.com/?q=Av. Principal 123, Ciudad",
        isButton: true,
        icon: `<path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
            <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>`,
    },
    {
        title: "HORARIO",
        text: "Lun-Vie: 9:00 - 18:00",
        url: "#",
        isButton: false,
        icon: `<path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>`,
    },
    {
        title: "TELÉFONO",
        text: "(123) 456-7890",
        url: "tel:(123) 456-7890",
        isButton: true,
        icon: `<path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>`,
    },
    // {
    //     title: "EMAIL",
    //     text: "info@dogdays.com",
    //     url: "mailto:info@dogdays.com",
    //     isButton: true,
    //     icon: `<path
    //         stroke-linecap="round"
    //         stroke-linejoin="round"
    //         stroke-width="2"
    //         d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>`,
    // },
    {
        title: "SÍGUENOS EN",
        text: "Facebook",
        url: "https://www.facebook.com/",
        isButton: true,
        icon: `<path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />`,
    },
];