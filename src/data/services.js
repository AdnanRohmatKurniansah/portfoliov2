export const servicesData = [
  {
    slug: 'website-development',
    number: '01',
    title: 'Website Development',
    shortTitle: 'Website',
    eyebrow: 'Website Development',
    description: 'Modern, fast, and purposeful websites built for businesses, creators, and organizations, with thoughtful structure, responsive interfaces, strong performance, and a clear focus on helping visitors understand and engage with your brand.',
    longDescription:
      'From company profiles to landing pages and personal portfolios, I build websites that are clean, performant, and easy to manage. Technology is chosen based on the project — Next.js or Astro for modern static/hybrid sites, PHP/Laravel or CodeIgniter for server-rendered projects. Every build starts with a clear understanding of goals and ends with a product that represents the client with confidence.',

    // startingPrice: 'Rp 2.500.000',
    // priceLabel: 'Starting from',
    // deliveryTime: '1–3 weeks',

    techStacks: [
      {
        label: 'Modern / JAMstack',
        description: 'Best for performance, SEO, and Vercel/Netlify hosting.',
        technologies: ['Next.js', 'Astro', 'React.js', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Netlify'],
      },
      {
        label: 'PHP / Server-Rendered',
        description: 'Best for cPanel/shared hosting or existing PHP infrastructure.',
        technologies: ['PHP', 'Laravel', 'CodeIgniter', 'MySQL', 'Bootstrap', 'jQuery'],
      },
    ],

    highlights: [
      { number: '01', title: 'Responsive by default', desc: 'Looks great on every screen size — mobile, tablet, and desktop.' },
      { number: '02', title: 'Performance focused', desc: 'Fast load times with clean code and optimized assets.' },
      { number: '03', title: 'SEO ready', desc: 'Proper metadata, semantic HTML, and structured data from the start.' },
      { number: '04', title: 'Stack flexibility', desc: 'Next.js/Astro or PHP/Laravel — chosen to match your hosting and team.' },
    ],

    canBuild: [
      'Company profile websites',
      'Landing pages',
      'Personal portfolio websites',
      'Marketing websites',
      'Event & campaign pages',
      'Blog & content sites',
    ],

    benefits: [
      'Technology chosen based on your hosting environment and requirements',
      'Mobile-first implementation with cross-browser compatibility',
      'Performance optimization included in every project',
      'Clean code structure that any developer can maintain',
      'Deployment assistance included',
      'Post-launch support available',
    ],

    // pricing: [
    //   {
    //     name: 'Starter',
    //     startingFrom: 'Rp 2.500.000',
    //     suitable: 'Simple personal or small business websites.',
    //     features: [
    //       'Up to 3 pages',
    //       'Responsive design',
    //       'Basic on-page SEO',
    //       'Contact form integration',
    //       'Basic performance optimization',
    //       'Deployment',
    //     ],
    //     highlight: false,
    //   },
    //   {
    //     name: 'Business',
    //     startingFrom: 'Rp 4.500.000',
    //     suitable: 'Businesses that need a complete, professional website.',
    //     features: [
    //       'Up to 7 pages',
    //       'Custom section design',
    //       'Responsive design',
    //       'Full SEO setup',
    //       'Contact / form integration',
    //       'Analytics integration',
    //       'Performance optimization',
    //       'Deployment',
    //     ],
    //     highlight: true,
    //   },
    //   {
    //     name: 'Custom',
    //     startingFrom: 'Rp 7.500.000+',
    //     suitable: 'Complex websites with custom functionality and requirements.',
    //     features: [
    //       'Custom page structure',
    //       'Advanced interactive features',
    //       'API & third-party integration',
    //       'CMS setup (if required)',
    //       'Advanced performance tuning',
    //       'Custom animations',
    //       'Deployment',
    //     ],
    //     highlight: false,
    //   },
    // ],

    process: [
      { step: '01', title: 'Discovery', desc: 'Understand goals, audience, content structure, and design direction.' },
      { step: '02', title: 'Planning', desc: 'Define page structure, sitemap, technology choices, and timeline.' },
      { step: '03', title: 'Development', desc: 'Build the website with clean, maintainable code and responsive layout.' },
      { step: '04', title: 'Launch & Support', desc: 'Deploy, test across devices, optimize, and provide post-launch guidance.' },
    ],

    faqs: [
      { q: 'How long does development take?', a: 'A typical website takes 1–3 weeks depending on complexity and how quickly content is provided.' },
      { q: 'Can I choose the technology?', a: 'Yes. I work with both modern stacks (Next.js, Astro) and PHP-based stacks (Laravel, CodeIgniter) based on your hosting environment and preferences.' },
      { q: 'Is hosting included?', a: 'Hosting itself is not included, but I assist with deployment to Vercel, Netlify, or cPanel-based hosting depending on the stack.' },
      { q: 'Can the website be expanded later?', a: 'Yes. Every project is built with a clear structure so adding pages or features later is straightforward.' },
      { q: 'Do you offer content writing?', a: 'I do not provide copywriting, but I can advise on structure and help refine existing content.' },
    ],

    cta: {
      heading: "Let's build your website",
      description: 'Have a website project in mind? Tell me about your goals and preferred stack — I\'ll share how I can help.',
    },
  },
  {
    slug: 'fullstack-web-development',
    number: '02',
    title: 'Fullstack Web Development',
    shortTitle: 'Fullstack',
    eyebrow: 'Fullstack Web Development',
    description: 'Complete web applications built end-to-end, from frontend interfaces and backend systems to databases, authentication, and third-party integrations, designed to support real business workflows and provide a reliable foundation for future growth.',
    longDescription:
      'I build full-featured web applications that handle real business complexity. From authentication and data modeling to dashboards and integrations, I cover every layer of the stack. Projects may combine React/Next.js on the frontend with Node.js/Express or Laravel on the backend, depending on what fits the product best.',

    // startingPrice: 'Rp 8.000.000',
    // priceLabel: 'Starting from',
    // deliveryTime: '3–8 weeks',

    techStacks: [
      {
        label: 'MERN / Next.js Stack',
        description: 'React/Next.js frontend with Node.js + Express backend and MongoDB or PostgreSQL.',
        technologies: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Shadcn/UI', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'Prisma', 'Supabase', 'Vercel'],
      },
      {
        label: 'PHP / Laravel Stack',
        description: 'Laravel backend with React or Blade frontend and MySQL database.',
        technologies: ['Laravel', 'PHP', 'React.js', 'MySQL', 'Bootstrap', 'jQuery', 'Tailwind CSS'],
      },
    ],

    highlights: [
      { number: '01', title: 'End-to-end ownership', desc: 'One developer responsible for the entire stack — frontend, backend, and database.' },
      { number: '02', title: 'Scalable architecture', desc: 'Structure designed to grow with your product.' },
      { number: '03', title: 'Authentication built in', desc: 'Secure auth flows included from day one.' },
      { number: '04', title: 'Flexible stack', desc: 'MERN/Next.js or Laravel — whichever fits your project best.' },
    ],

    canBuild: [
      'SaaS products',
      'Web dashboards',
      'Internal business tools',
      'Booking & scheduling systems',
      'Community platforms',
      'Custom web applications',
    ],

    benefits: [
      'Consistent architecture across the full stack reduces integration friction',
      'Single point of contact for the entire project',
      'Role-based access and authentication handled properly',
      'Clean database schema designed for long-term maintainability',
      'Third-party service integrations — Midtrans, email, Leaflet maps',
      'Deployment and hosting setup included',
    ],

    // pricing: [
    //   {
    //     name: 'MVP',
    //     startingFrom: 'Rp 8.000.000',
    //     suitable: 'Startups and early-stage products needing a working foundation.',
    //     features: [
    //       'User authentication',
    //       'Core database setup',
    //       'Essential CRUD operations',
    //       'Basic dashboard or UI',
    //       'REST API',
    //       'Deployment',
    //     ],
    //     highlight: false,
    //   },
    //   {
    //     name: 'Business',
    //     startingFrom: 'Rp 15.000.000',
    //     suitable: 'Applications with more complete requirements and business logic.',
    //     features: [
    //       'Authentication + role-based access',
    //       'Advanced dashboard',
    //       'Complex database architecture',
    //       'Full REST API',
    //       'Business logic implementation',
    //       'Third-party integrations',
    //       'Email notifications',
    //       'Deployment',
    //     ],
    //     highlight: true,
    //   },
    //   {
    //     name: 'Custom',
    //     startingFrom: 'Rp 25.000.000+',
    //     suitable: 'Complex platforms with many modules, roles, and integrations.',
    //     features: [
    //       'All Business features',
    //       'Multiple user roles',
    //       'Advanced integrations',
    //       'Complex business logic',
    //       'Performance optimization',
    //       'Modular architecture',
    //       'Documentation',
    //       'Custom infrastructure setup',
    //     ],
    //     highlight: false,
    //   },
    // ],

    process: [
      { step: '01', title: 'Discovery', desc: 'Understand the product, user types, business logic, and technical requirements.' },
      { step: '02', title: 'Architecture', desc: 'Define data models, API structure, technology choices, and module breakdown.' },
      { step: '03', title: 'Development', desc: 'Build incrementally — backend first, then frontend, integrated progressively.' },
      { step: '04', title: 'Launch & Support', desc: 'Deploy to production, test thoroughly, and provide support after launch.' },
    ],

    faqs: [
      { q: 'Can you work with an existing backend?', a: 'Yes. I can build a React/Next.js frontend on top of an existing API, whether it\'s built with Laravel, Express, or another framework.' },
      { q: 'Can you build authentication from scratch?', a: 'Yes. I implement secure auth flows including email/password, OAuth, and role-based access control.' },
      { q: 'Can you integrate Midtrans payment?', a: 'Yes. Midtrans payment integration including webhook handling is part of my regular work.' },
      { q: 'Can the application be expanded after launch?', a: 'Yes. The architecture is designed with extensibility in mind so new features can be added cleanly.' },
      { q: 'Which database do you use?', a: 'Depends on the stack and project. MongoDB for document-based needs, MySQL for Laravel/PHP projects, and PostgreSQL or Supabase for Next.js/Node.js projects.' },
    ],

    cta: {
      heading: "Let's build your application",
      description: 'Have a web application idea or an existing project that needs development? Let\'s talk about what you need.',
    },
  },
  {
    slug: 'backend-api-development',
    number: '03',
    title: 'Backend & API Development',
    shortTitle: 'Backend & API',
    eyebrow: 'Backend & API Development',
    description: 'Reliable server-side systems and clean APIs designed to power modern applications, with structured architecture, secure authentication, database management, validation, and integrations that keep your frontend and business logic working together smoothly.',
    longDescription:
      'I design and build backend systems that are secure, well-structured, and easy to integrate with. Whether you need a REST API for a new frontend, an authentication layer, database architecture, or third-party integrations — I build systems that work cleanly. The right backend stack is chosen based on the project: Node.js/Express for JavaScript-first environments, Laravel for PHP-based projects.',

    // startingPrice: 'Rp 4.000.000',
    // priceLabel: 'Starting from',
    // deliveryTime: '2–5 weeks',

    techStacks: [
      {
        label: 'Node.js Stack',
        description: 'Suitable for JavaScript-first teams and API-only projects.',
        technologies: ['Node.js', 'Express.js', 'TypeScript', 'MongoDB', 'PostgreSQL', 'MySQL', 'Prisma', 'Supabase'],
      },
      {
        label: 'PHP / Laravel Stack',
        description: 'Suitable for PHP environments and Laravel-based backends.',
        technologies: ['Laravel', 'PHP', 'MySQL', 'CodeIgniter'],
      },
    ],

    highlights: [
      { number: '01', title: 'Clean API design', desc: 'Well-structured REST APIs with consistent patterns and clear responses.' },
      { number: '02', title: 'Secure by default', desc: 'Authentication, authorization, and input validation built into the foundation.' },
      { number: '03', title: 'Database architecture', desc: 'Schemas designed for query performance and long-term maintainability.' },
      { number: '04', title: 'Stack flexibility', desc: 'Node.js/Express or Laravel — based on the project context.' },
    ],

    canBuild: [
      'REST APIs for web and mobile apps',
      'Authentication & authorization systems',
      'Admin & internal APIs',
      'Third-party service integrations',
      'Database design & implementation',
      'Backend for existing frontends',
    ],

    benefits: [
      'APIs designed with clear contracts that frontend teams can depend on',
      'Authentication and security handled correctly from the start',
      'Database schema optimized for the application\'s real access patterns',
      'Consistent error handling and response structures',
      'Integration with Midtrans, email services, and Leaflet maps',
      'Documentation for all API endpoints',
    ],

    // pricing: [
    //   {
    //     name: 'API Starter',
    //     startingFrom: 'Rp 4.000.000',
    //     suitable: 'Small APIs for a single application or use case.',
    //     features: [
    //       'REST API design',
    //       'Core CRUD endpoints',
    //       'Basic authentication',
    //       'Database setup',
    //       'Input validation',
    //       'Deployment',
    //     ],
    //     highlight: false,
    //   },
    //   {
    //     name: 'Business API',
    //     startingFrom: 'Rp 8.000.000',
    //     suitable: 'APIs for production applications with more complex requirements.',
    //     features: [
    //       'Full REST API',
    //       'Role-based authentication',
    //       'Complex database schema',
    //       'Business logic',
    //       'Third-party integrations',
    //       'Email notifications',
    //       'API documentation',
    //       'Deployment',
    //     ],
    //     highlight: true,
    //   },
    //   {
    //     name: 'Custom Backend',
    //     startingFrom: 'Rp 15.000.000+',
    //     suitable: 'Large backend systems with multiple services and integrations.',
    //     features: [
    //       'All Business API features',
    //       'Multiple service integrations',
    //       'Advanced business logic',
    //       'Performance optimization',
    //       'Modular architecture',
    //       'Full documentation',
    //     ],
    //     highlight: false,
    //   },
    // ],

    process: [
      { step: '01', title: 'Requirements', desc: 'Map out entities, endpoints, user roles, business logic, and integration needs.' },
      { step: '02', title: 'Design', desc: 'Design database schema, API structure, and authentication flows.' },
      { step: '03', title: 'Development', desc: 'Build endpoints, implement business logic, add validation and security.' },
      { step: '04', title: 'Testing & Deployment', desc: 'Test all endpoints, document the API, and deploy to production.' },
    ],

    faqs: [
      { q: 'Can you build an API for an existing React or Next.js frontend?', a: 'Yes. I can build a Node.js/Express or Laravel backend that integrates with an existing React or Next.js frontend.' },
      { q: 'Can you work with an existing database?', a: 'Yes. I can build or extend a backend that works with an existing MySQL, MongoDB, or PostgreSQL schema.' },
      { q: 'Do you provide API documentation?', a: 'Yes. Business and Custom packages include documentation for all endpoints.' },
      { q: 'Can you integrate Midtrans payment?', a: 'Yes. Midtrans integration including webhook and payment verification is something I handle regularly.' },
      { q: 'Can the API be expanded later?', a: 'Yes. The architecture is modular so additional endpoints and features can be added without restructuring existing code.' },
    ],

    cta: {
      heading: "Let's build your backend",
      description: 'Need a reliable API or backend system? Tell me about your project and what you need it to do.',
    },
  },
  {
    slug: 'custom-web-solutions',
    number: '04',
    title: 'Custom Web Solutions',
    shortTitle: 'Custom Solutions',
    eyebrow: 'Custom Web Solutions',
    description: 'Tailored digital products built around your specific business problem, whether you need an e-commerce platform, booking system, internal management tool, community platform, or another custom solution that does not fit an off-the-shelf product.',
    longDescription:
      'Some projects don\'t fit neatly into a category. E-commerce systems, booking platforms, community tools, internal management systems, or hybrid applications — if it involves the web and solves a real problem, I can build it. Technology is selected based entirely on the requirements: the right stack for the job, not a default template.',

    // startingPrice: 'Rp 5.000.000',
    // priceLabel: 'Starting from',
    // deliveryTime: 'Depends on scope',

    techStacks: [
      {
        label: 'JavaScript / TypeScript',
        description: 'For modern, scalable web applications.',
        technologies: ['Next.js', 'React.js', 'TypeScript', 'Node.js', 'Express.js', 'Tailwind CSS', 'Shadcn/UI'],
      },
      {
        label: 'PHP Ecosystem',
        description: 'For PHP-based or cPanel-hosted projects.',
        technologies: ['Laravel', 'PHP', 'CodeIgniter', 'MySQL', 'Bootstrap', 'jQuery'],
      },
      {
        label: 'Data & Integrations',
        description: 'Databases, ORMs, and third-party services.',
        technologies: ['MongoDB', 'PostgreSQL', 'MySQL', 'Supabase', 'Prisma', 'Midtrans', 'Leaflet'],
      },
    ],

    highlights: [
      { number: '01', title: 'Problem-first approach', desc: 'The solution is designed around the problem, not forced into an existing template.' },
      { number: '02', title: 'Stack agnostic', desc: 'Technology chosen based on requirements — JS/TS ecosystem or PHP ecosystem.' },
      { number: '03', title: 'End-to-end delivery', desc: 'From requirements and architecture to deployment and post-launch support.' },
      { number: '04', title: 'Real-world integration', desc: 'Payment, maps, email, and other third-party services handled properly.' },
    ],

    canBuild: [
      'E-commerce & online store systems',
      'Booking & reservation platforms',
      'Community & directory platforms',
      'Internal management systems',
      'Hybrid website + application',
      'Custom digital tools for businesses',
    ],

    benefits: [
      'Solution designed specifically for your use case — not a template stretched to fit',
      'Technology selected based on actual project requirements',
      'Payment gateway (Midtrans), maps (Leaflet), and email services integrated properly',
      'Complete project from discovery to deployment',
      'Honest scoping — scope is defined before development starts',
      'Post-launch support available',
    ],

    // pricing: [
    //   {
    //     name: 'Focused Build',
    //     startingFrom: 'Rp 5.000.000',
    //     suitable: 'Smaller custom solutions with a defined and limited scope.',
    //     features: [
    //       'Requirements discovery',
    //       'Core feature development',
    //       'Database setup',
    //       'Responsive design',
    //       'Basic integrations',
    //       'Deployment',
    //     ],
    //     highlight: false,
    //   },
    //   {
    //     name: 'Complete Build',
    //     startingFrom: 'Rp 10.000.000',
    //     suitable: 'More complete custom systems with multiple features and integrations.',
    //     features: [
    //       'Full requirements discovery',
    //       'Architecture planning',
    //       'Complete feature set',
    //       'Authentication & roles',
    //       'Third-party integrations',
    //       'Admin panel',
    //       'Deployment',
    //     ],
    //     highlight: true,
    //   },
    //   {
    //     name: 'Enterprise',
    //     startingFrom: 'Rp 20.000.000+',
    //     suitable: 'Complex systems with advanced requirements, multiple roles, and integrations.',
    //     features: [
    //       'All Complete Build features',
    //       'Complex business logic',
    //       'Multiple user roles',
    //       'Performance optimization',
    //       'Modular architecture',
    //       'Full documentation',
    //       'Extended support',
    //     ],
    //     highlight: false,
    //   },
    // ],

    process: [
      { step: '01', title: 'Discovery', desc: 'Deeply understand the problem, users, existing systems, and success criteria.' },
      { step: '02', title: 'Scoping', desc: 'Define features, stack choice, architecture, timeline, and deliverables.' },
      { step: '03', title: 'Development', desc: 'Build the solution incrementally with regular check-ins.' },
      { step: '04', title: 'Launch & Support', desc: 'Deploy, test, and provide support after launch.' },
    ],

    faqs: [
      { q: 'How is pricing determined for custom projects?', a: 'Pricing is based on scope — number of features, integrations, user roles, and estimated development time. I provide a clear estimate after a discovery call.' },
      { q: 'Can you build an e-commerce system?', a: 'Yes. Product catalog, cart, checkout, Midtrans payment integration, order management, and admin panel are all within scope.' },
      { q: 'Can you build a booking or reservation system?', a: 'Yes. I have built booking platforms with real-time availability, dynamic pricing, and payment integration.' },
      { q: 'What technology will you use?', a: 'Decided during scoping based on your requirements, hosting environment, and team preferences. I work with both JS/TS (Next.js, Node.js) and PHP (Laravel, CodeIgniter) stacks.' },
      { q: 'Do you work on existing codebases?', a: 'Yes, depending on the technology used. I can extend, refactor, or integrate new features into an existing project.' },
    ],

    cta: {
      heading: "Let's solve the problem together",
      description: 'Tell me what you\'re trying to build or what problem you need to solve — I\'ll share an honest approach and estimate.',
    },
  },
];

export function getServiceBySlug(slug) {
  return servicesData.find((s) => s.slug === slug) ?? null;
}
