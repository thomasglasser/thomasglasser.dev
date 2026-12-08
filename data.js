const PORTFOLIO_DATA = {
    site: {
        tabTitle: "Thomas Glasser | Portfolio",
        description: "Portfolio of Thomas Glasser, Digital Arts and Sciences student and Java game systems developer.",
        favicon: "favicon.ico",
        logoTitle: "THOMAS GLASSER",
        easterEggTitle: "TOMMY GLASSER",
        subtitle: "PORTFOLIO EDITION",
        navBrand: "THOMAS GLASSER",
        cornerLeft: "Portfolio",
        cornerRight: "Thomas Glasser",
        copyrightName: "Thomas Glasser",
        domain: "thomasglasser.dev"
    },

    sections: {
        experience: {
            heading: "Experience",
            hint: "Leadership, university roles, and freelance engineering."
        },
        education: {
            heading: "Education",
            hint: "Degrees, study abroad, and core coursework."
        },
        projects: {
            heading: "Projects",
            hint: "Click any entry to view architecture, trailers, and links."
        },
        about: {
            heading: "About & Technical Skills"
        }
    },

    contact: {
        heading: "Get In Touch",
        sub: "Open to software engineering and game development internships.",
        github: "https://github.com/thomasglasser",
        linkedin: "https://linkedin.com/in/thomasglasser",
        links: [
            { label: "Email", url: "mailto:thomas@thomasglasser.dev" },
            { label: "GitHub", url: "https://github.com/thomasglasser" },
            { label: "LinkedIn", url: "https://linkedin.com/in/thomasglasser" }
        ]
    },

    panorama: {
        mode: "cubemap",
        cubemap: [
            "assets/panorama/panorama_0.png",
            "assets/panorama/panorama_1.png",
            "assets/panorama/panorama_2.png",
            "assets/panorama/panorama_3.png",
            "assets/panorama/panorama_4.png",
            "assets/panorama/panorama_5.png"
        ],
        wideImage: "assets/panorama.png"
    },

    splashes: [
        "2.6M+ downloads!",
        "Data-driven!",
        "Runs on Java!",
        "NeoForge & Fabric!",
        "MultiLoader ready!"
    ],

    about: {
        name: "Thomas Glasser",
        headshot: "headshot.jpg",
        headshotAlt: "Portrait of Thomas Glasser",
        bio: "Digital Arts and Sciences student with a Computer and Information Science and Engineering minor at the University of Florida. I focus on extensible Java gameplay systems, cross-loader Minecraft modding APIs, and data-driven tooling."
    },

    experience: [
        {
            id: "star-mentor",
            title: "University of Florida - College of Engineering",
            subtitle: "Student Transition and Retention (STAR) Mentor",
            date: "May 2025 - May 2026",
            highlight: "28 Freshmen Mentored",
            highlightTone: "gold",
            icon: "assets/icons/uf.ico",
            iconFit: "cover",
            iconBg: "#0021a5",
            banner: "",
            summary: "Mentored 28 incoming engineering freshmen alongside a team of 8 mentors.",
            overview: "Guided first-year engineering students through academic transition, career readiness, and university life.",
            bullets: [
                "Worked in a team of 6 full-time and 2 part-time mentors for 28 incoming first-year students.",
                "Enhanced study techniques, time management, goal setting, exam preparation, and other competencies proven to boost classroom success.",
                "Guided students in pursuing opportunities like studying abroad, pursuing internships, engaging in research, organizational leadership, and preparing for post-college careers.",
                "Supported students in adapting to UF life, fostering personal development, emotional intelligence, interpersonal skills, self-efficacy, confidence, and overall well-being."
            ],
            tags: ["Mentorship", "Leadership", "Academic Advising"],
            media: { youtubeId: "", videoSrc: "", screenshots: [] },
            links: []
        },
        {
            id: "deans-office",
            title: "University of Florida - College of Engineering",
            subtitle: "Dean's Office Student Assistant",
            date: "Oct 2025 - Nov 2025",
            highlight: "Executive Ops",
            highlightTone: "cherry",
            icon: "assets/icons/uf.ico",
            iconFit: "cover",
            iconBg: "#0021a5",
            banner: "",
            summary: "Supported administrative workflows, student records, and executive logistics.",
            overview: "Handled daily front-office operations and coordination for college initiatives inside the College of Engineering Dean's Office.",
            bullets: [
                "Facilitated daily administrative and operational workflows across the Dean's Office, managing confidential student records and routing high-volume academic inquiries.",
                "Coordinated data tracking, logistics, and documentation for college initiatives, student programs, and executive leadership tasks."
            ],
            tags: ["Operations", "Data Tracking", "Coordination"],
            media: { youtubeId: "", videoSrc: "", screenshots: [] },
            links: []
        },
        {
            id: "freelance-dev",
            title: "Freelance Gameplay Developer",
            subtitle: "Java • Custom Game Modifications",
            date: "Mar 2022 - Aug 2024",
            highlight: "100% 5-Star (18 Reviews)",
            highlightTone: "green",
            icon: "assets/icons/mc.png",
            iconFit: "contain",
            iconPixelated: true,
            iconBg: "",
            banner: "",
            summary: "Built custom Java Minecraft modifications for private clients with a 100% 5-star rating.",
            overview: "Delivered custom gameplay systems from client pitch through technical spec, implementation, and profiling.",
            bullets: [
                "Programmed custom Java modifications and gameplay features for private clients, maintaining a 100% 5-star rating across 18 verified reviews.",
                "Translated abstract client concepts into technical specification documents and maintainable, production-ready codebases.",
                "Performed end-to-end bug testing, profiling, and iterative feature optimization based on client requirements."
            ],
            tags: ["Java", "Client Specs", "Profiling", "Gameplay Systems"],
            media: { youtubeId: "", videoSrc: "", screenshots: [] },
            links: []
        }
    ],

    education: [
        {
            id: "uf-badas",
            title: "University of Florida",
            subtitle: "B.A. in Digital Arts and Sciences • CISE Minor",
            date: "Expected May 2028",
            highlight: "Digital Arts + CS",
            highlightTone: "cherry",
            icon: "assets/icons/uf.png",
            iconFit: "contain",
            iconBg: "linear-gradient(180deg, #d3cce2 0%, #b9b0cc 100%)",
            banner: "",
            summary: "Blending interactive media design with core computer science and software engineering.",
            overview: "Pursuing a Bachelor of Arts in Digital Arts and Sciences alongside a Computer and Information Science and Engineering minor.",
            bullets: [
                "Relevant Coursework: Object-Oriented Programming, Game Design, Data Structures and Algorithms."
            ],
            tags: ["OOP", "Game Design", "Data Structures & Algorithms"],
            media: { youtubeId: "", videoSrc: "", screenshots: [] },
            links: []
        },
        {
            id: "ku-abroad",
            title: "Kyoto University",
            subtitle: "Cross-Cultural Engineering Design • Kyoto, Japan",
            date: "Summer 2026",
            highlight: "Study Abroad",
            highlightTone: "gold",
            icon: "assets/icons/ku.png",
            iconFit: "contain",
            iconBg: "linear-gradient(180deg, #d3cce2 0%, #b9b0cc 100%)",
            banner: "",
            summary: "Summer engineering design, 3D engines, and Japanese language program in Kyoto.",
            overview: "Completed the Cross-Cultural Engineering Design study abroad program in partnership with Kyoto University during Summer 2026.",
            bullets: [
                "Relevant Coursework: Culturally Aware Design, 3D Engines in Practice, Beginning Japanese 1."
            ],
            tags: ["Culturally Aware Design", "3D Engines in Practice", "Japanese 1"],
            media: { youtubeId: "", videoSrc: "", screenshots: [] },
            links: []
        },
        {
            id: "psc-aa",
            title: "Pensacola State College",
            subtitle: "Associate of Arts in General Studies",
            date: "May 2024",
            highlight: "Dual-Language Core",
            highlightTone: "cherry",
            icon: "assets/icons/psc.png",
            iconFit: "contain",
            iconBg: "linear-gradient(180deg, #d3cce2 0%, #b9b0cc 100%)",
            banner: "",
            summary: "Foundational coursework in Java and C++ programming.",
            overview: "Completed Associate of Arts degree prior to transferring to the University of Florida.",
            bullets: [
                "Relevant Coursework: Java Programming, C++ Programming."
            ],
            tags: ["Java", "C++"],
            media: { youtubeId: "", videoSrc: "", screenshots: [] },
            links: []
        }
    ],

    projects: [
        {
            id: "mineraculous",
            title: "Mineraculous",
            subtitle: "Java • NeoForge",
            date: "Mar 2024 - Present",
            highlight: "9-Person Agile Team",
            highlightTone: "cherry",
            icon: "https://avatars.githubusercontent.com/u/271898914?s=200&v=4",
            iconFit: "cover",
            iconBg: "",
            modrinthSlug: "",
            banner: "",
            summary: "Data-driven Minecraft mod adapting Miraculous with a 9-person Agile team.",
            overview: "Leading a team of 3 developers and 6 designers to build extensible Miraculous gameplay mechanics in modern Minecraft without sacrificing vanilla visual polish or runtime performance.",
            bullets: [
                "Led an Agile team of 3 developers and 6 designers to implement elements of the Miraculous television show into modern Minecraft using the NeoForge modification API.",
                "Managed version control, branching workflows, and code reviews for the team using Git and GitHub.",
                "Implemented a data-driven architecture using JSON serialization, enabling custom power and visual definitions without source code modification.",
                "Architected modular and extensible game mechanics adhering to vanilla Minecraft visual and performance standards, reducing runtime overhead."
            ],
            tags: ["Java", "NeoForge", "JSON", "Git", "Agile"],
            media: {
                youtubeId: "",
                videoSrc: "",
                screenshots: []
            },
            links: [
                { label: "Source", url: "https://github.com/thomasglasser/Mineraculous" },
                { label: "Wiki", url: "https://mineraculous.wiki.thomasglasser.dev/" },
                { label: "Discord", url: "https://discord.gg/Vd6yX2ngWX" }
            ]
        },
        {
            id: "sherds-api",
            title: "Sherds API",
            subtitle: "Java • NeoForge, Fabric & Quilt",
            date: "Apr 2023 - Present",
            highlight: "2.6M+ Downloads",
            highlightTone: "green",
            icon: "",
            iconFit: "cover",
            iconPixelated: true,
            iconBg: "",
            modrinthSlug: "sherdsapi",
            banner: "",
            summary: "Open-source cross-loader API for registering custom pottery patterns with only a texture.",
            overview: "Built to remove boilerplate for mod authors adding custom Pottery Sherd variants across NeoForge and Fabric from a single codebase.",
            bullets: [
                "Developed an open-source Minecraft API surpassing 2.6M total downloads, enabling dynamic pottery pattern registration via texture injection.",
                "Engineered cross-platform compatibility layers supporting NeoForge and Fabric mod loaders simultaneously to maximize adoption.",
                "Authored comprehensive technical documentation and sample implementations to streamline third-party developer integration."
            ],
            tags: ["Java", "NeoForge", "Fabric", "MultiLoader", "Open Source"],
            media: {
                youtubeId: "",
                videoSrc: "",
                screenshots: []
            },
            links: [
                { label: "Source", url: "https://github.com/thomasglasser/Sherds-API" },
                { label: "Releases", url: "https://modrinth.com/mod/sherdsapi" },
                { label: "Wiki", url: "https://github.com/thomasglasser/Sherds-API/wiki" }
            ]
        },
        {
            id: "bundle-weight",
            title: "Bundle Weight",
            subtitle: "Java • NeoForge, Fabric & Quilt",
            date: "2024 - Present",
            highlight: "41K+ Downloads",
            highlightTone: "green",
            icon: "",
            iconFit: "cover",
            iconPixelated: true,
            iconBg: "",
            modrinthSlug: "bundleweight",
            banner: "",
            summary: "Cross-loader library and companion mod decoupling item stack size from Minecraft bundle capacity.",
            overview: "A two-part open-source collection: 'Bundle Weight, There's More!' introduces a customizable item data component for fractional or decimal bundle weights, and 'Bundle Weight, There's Four!' applies it so full 4-piece tool or armor sets fit in a single bundle.",
            bullets: [
                "Engineered the custom bundleweight:bundle_weight item data component supporting both fractional ({numerator, denominator}) and decimal double values, decoupling bundle capacity from max stack size.",
                "Built and shipped 'Bundle Weight, There's Four!' on top of the API to automatically set max-stack-1 items to 1/4 bundle weight across client and server.",
                "Maintained cross-loader compatibility for NeoForge, Fabric, and Quilt through Minecraft 26.1.2, publishing Maven packages via Cloudsmith under GPLv3."
            ],
            tags: ["Java", "NeoForge", "Fabric", "Quilt", "Data Components", "Maven"],
            media: {
                youtubeId: "",
                videoSrc: "",
                screenshots: []
            },
            links: [
                { label: "Source (API)", url: "https://github.com/thomasglasser/Bundle-Weight-Theres-More" },
                { label: "Source (Mod)", url: "https://github.com/thomasglasser/Bundle-Weight-Theres-Four" },
                { label: "Releases", url: "https://modrinth.com/mod/bundleweight" }
            ]
        }
    ],

    skills: [
        {
            category: "Languages",
            items: ["Java", "C#", "C++", "Python", "HTML/CSS"]
        },
        {
            category: "Game Development Tools",
            items: ["Unity", "Unreal Engine", "NeoForge", "Fabric", "MultiLoader"]
        },
        {
            category: "Developer Tools",
            items: ["Git", "GitHub", "Gradle", "IntelliJ IDEA", "CLion", "Trello"]
        }
    ]
};