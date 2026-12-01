const projects = [
  {
    id: 'anime-fusion',
    title: 'AnimeFusion',
    shortDesc: 'A modern anime discovery platform with genre filtering, favorites management, and detailed anime information from the Jikan API.',
    description: `AnimeFusion is a feature-rich anime discovery application that retrieves and displays anime data from the Jikan API (unofficial MyAnimeList API). Built with React 18 and Redux for state management, it provides a seamless browsing experience across popular, currently airing, and upcoming anime categories.

The interface features a responsive card-based layout with hover overlays displaying source, score, episodes, and rating information. Users can filter by genre, rating, score threshold, and media type, with real-time search across the entire dataset. Each anime card includes a quick-add button for the personalized "My List" collection, which persists across sessions via Redux state.

Detail pages offer comprehensive information including synopsis, studio details, genre tags, score breakdowns, episode counts, and embedded YouTube trailers. The application implements infinite scroll pagination for efficient data loading, reducing initial payload and improving perceived performance.

The UI is designed with a mobile-first dark theme using CSS custom properties for consistent theming. Features include skeleton loading states, smooth card reveal animations with staggered delays, a floating scroll-to-top button, glassmorphism navigation with backdrop blur, animated gradient accents, and subtle background glow effects. The responsive grid adapts fluidly from 5 columns on desktop to 2 columns on mobile, with a hamburger navigation menu for small screens.

All filtering and state management is handled client-side through Redux, keeping API interactions minimal and the user experience snappy. The project demonstrates modern React patterns including hooks, functional components, and Redux store integration.`,
    stack: ['React', 'Redux', 'Jikan API', 'React Router'],
    github: 'https://github.com/Mahmoudlammadni/Anime-Api',
    live: null,
    images: [
      'projects/anime-fusion/first.png',
      'projects/anime-fusion/upcaming.png',
      'projects/anime-fusion/popular.png',
      'projects/anime-fusion/mylist.png',
      'projects/anime-fusion/detailsone.png',
      'projects/anime-fusion/details2trailer.png',
      'projects/anime-fusion/details3.png',
    ]
},

{
  id: 'healthy-laayoune',
  title: 'Healthy Laayoune - Clinic Management Platform',

  shortDesc: 'A full-stack clinic management platform combining medical administration, patient management, appointment scheduling, financial operations, inventory tracking, and a multilingual patient-facing portal with real-time communication.',

  description: `Healthy Laayoune is a comprehensive full-stack clinic management platform developed as a graduation project for the DTS Full Stack Development programme at CMC. The application is designed to digitize medical practice operations by centralizing administrative, medical, financial, and patient-related workflows within an integrated web-based system.

The platform consists of a React-based administrative dashboard powered by a Laravel REST API, alongside a separate patient-facing web application that allows patients to interact with the clinic remotely. This architecture provides distinct interfaces for internal clinic staff and external patients.

The administrative platform includes several interconnected management modules covering patient profiles, doctors, nurses, reception staff, reservations, medical sessions, periodic treatments, diagnoses, medications, medical tests, and prescriptions. It also provides tools for managing medical equipment, machine maintenance, technicians, inventory, stock operations, and financial records.

Staff management includes user administration and permission management, allowing the application to organize access to different administrative operations. The dashboard also provides analytical visualizations and machine-related graphs to facilitate the monitoring of clinic activities and operational data.

A dedicated patient-facing platform extends the application's functionality beyond internal administration. It provides public clinic information, articles, announcements, multilingual content in French, Arabic, and English, patient authentication, OTP-based registration, password recovery, reservation requests, document requests, and access to personal reservation information.

Real-time communication is implemented using Laravel Reverb and Laravel Echo, enabling event-driven synchronization between connected application components. The platform also includes an internal messaging system supporting text messages and file, image, and audio attachments.

Document generation is handled on the frontend using html2pdf.js, allowing the application to generate medical documents such as prescriptions, certificates, and laboratory reports. Email integration is also implemented for laboratory result communication.

The backend follows Laravel's MVC architecture, using Eloquent ORM for database interactions, dedicated controllers and service classes for business operations, API routes for communication, and Laravel Sanctum for token-based authentication. The administrative frontend is developed with React 19 and TypeScript, using Redux Toolkit for centralized state management and React Router for application navigation.

The project demonstrates practical experience in developing complex full-stack business applications, designing RESTful APIs, managing relational data, implementing real-time communication, integrating multiple application modules, and building interconnected administrative and patient-facing interfaces.`,

  stack: [
    'Laravel 12',
    'PHP',
    'React 19',
    'TypeScript',
    'JavaScript',
    'MySQL',
    'Tailwind CSS',
    'Material UI',
    'Redux Toolkit',
    'React Router',
    'Axios',
    'Laravel Sanctum',
    'Laravel Reverb',
    'Laravel Echo',
    'ApexCharts',
    'html2pdf.js',
    'Vite',
    'Docker'
  ],

  github: null,
  live: null,

  images: [
    'projects/cab-medical/14.jpg',
    'projects/cab-medical/2.jpg',
    'projects/cab-medical/3.jpg',
    'projects/cab-medical/4.jpg',
    'projects/cab-medical/5.jpg',
    'projects/cab-medical/6.jpg',
    'projects/cab-medical/7.jpg',
    'projects/cab-medical/8.jpg',
    'projects/cab-medical/9.jpg',
    'projects/cab-medical/10.jpg',
    'projects/cab-medical/1.jpg',
    'projects/cab-medical/12.jpg',
    'projects/cab-medical/13.jpg',
      
  ]
},
{
  id: 'dev-sahara',
  title: 'Dev Sahara - Digital Solutions Platform',

  shortDesc: 'A professional digital-solutions platform showcasing web development services, technical consulting, digital project planning, and technology resources.',

  description: `Dev Sahara is a digital-solutions platform developed to establish an online presence for a technology-oriented brand and showcase its services, expertise, and professional identity.

The website presents the company's services, focusing on web application development, digital solutions, technical consulting, guides, and design and project planning. It provides visitors with an overview of the company's capabilities and facilitates communication with potential clients.

Built with Next.js 15 and React 19, the platform uses a modern component-based architecture to deliver a responsive and interactive user experience. TypeScript provides static typing and improved code maintainability, while Tailwind CSS 4 supports consistent styling and responsive interface development.

The application integrates MongoDB through Mongoose for database management and includes authentication-related dependencies such as bcryptjs and JSON Web Tokens. Vercel Blob provides file storage capabilities, while Nodemailer supports email communication.

Additional libraries enhance the user experience and application functionality, including Framer Motion for animations, Chart.js for data visualization, Zod for schema validation, and Lucide React for interface icons.

The project demonstrates practical experience in developing modern full-stack web applications, building responsive interfaces, integrating database services, implementing authentication-related functionality, and working with modern React and Next.js technologies.`,

  stack: [
    'Next.js 15',
    'React 19',
    'TypeScript',
    'Tailwind CSS 4',
    'MongoDB',
    'Mongoose',
    'Node.js',
    'Vercel Blob',
    'JWT',
    'bcryptjs',
    'Nodemailer',
    'Framer Motion',
    'Chart.js',
    'Zod',
    'Lucide React'
  ],

  github: null,
  live: 'https://www.devsahara.com',

  images: [
    'projects/dev-sahara/3.png',
    'projects/dev-sahara/4.png',
    'projects/dev-sahara/5.png',
    'projects/dev-sahara/6.png',
    'projects/dev-sahara/7.png',
    'projects/dev-sahara/8.png',
    'projects/dev-sahara/9.png',
  ]
},

{
  id: 'abhshod-dms',
  title: 'ABHSHOD - Document Management System',

  shortDesc: 'An internal document and administrative management platform designed to digitize document workflows, organize administrative records, manage staff information, and facilitate document retrieval and payment-related operations.',

  description: `ABHSHOD DMS is an internal web-based document and administrative management application developed for ABHSHOD (Agence du Bassin Hydraulique de Sakia El Hamra et Oued Eddahab) to support its administrative workflows.

The application provides a centralized platform for organizing and managing administrative documents, reducing reliance on manual record handling and making information easier to access and retrieve.

The system includes a dashboard providing an overview of application data, document organization through categorized sections (Rubriques), document management, staff information management, and payment-related records.

A search functionality facilitates document and record retrieval, while structured data management helps maintain consistency across administrative operations. Excel export capabilities allow users to extract and work with structured information for administrative reporting.

The application implements authentication and role-based access control to protect sensitive administrative information and restrict access to authorized operations. Different user permissions govern access to documents, payment-related information, administrative modules, and management operations.

The backend follows Laravel's MVC architecture, using Eloquent ORM for database interactions and migrations for database structure management. The interface is developed using Blade templates, Tailwind CSS, and Alpine.js to provide a responsive and interactive user experience.

Particular attention is given to application security, including access control, authorization, session management, and protection of sensitive document operations.

The project demonstrates practical experience in developing business-oriented web applications, database management, authentication, authorization, document workflows, and translating real administrative requirements into software solutions.`,

  stack: [
    'Laravel 12',
    'PHP',
    'MySQL',
    'Blade',
    'Tailwind CSS',
    'Alpine.js',
    'OpenSpout',
    'Vite'
  ],

  github: null,
  live: null,

  images: [
    'projects/abhshod-dms/1.png',
    'projects/abhshod-dms/2.png',
    'projects/abhshod-dms/3.png',
    'projects/abhshod-dms/4.png',
    'projects/abhshod-dms/5.png',
    'projects/abhshod-dms/6.png',
    'projects/abhshod-dms/7.png',
    'projects/abhshod-dms/8.png',
    'projects/abhshod-dms/9.png',
   
  ]
},

  {
    id: 'task-management-saas',
    title: 'Task Management SaaS',
    shortDesc: 'A collaborative project management tool with real-time updates via WebSockets, drag-and-drop Kanban boards, team workspaces, and deadline notifications.',
    description: `This SaaS platform enables teams to organize, track, and deliver projects collaboratively in real time. At its core is a Kanban board system with drag-and-drop functionality that updates task status instantly across all connected clients using Socket.io and WebSocket connections. Every board action — task creation, movement, comment, or attachment — broadcasts to the workspace in milliseconds.

The React front end is built around component composition and state management via React Context and useReducer. Task cards support markdown descriptions, file attachments, checklists, due dates, priority labels, and assignee selection. Users can filter boards by assignee, tag, or status, and save custom view presets. The interface includes a sidebar with workspace navigation, direct messages, and a global search bar indexing all tasks across projects.

Workspace management includes team invitations via email links, role-based permissions (admin, editor, viewer), and usage analytics for paid tiers. Each workspace has its own activity log tracking all changes with user attribution and timestamps. Notifications are delivered both in-app and via email, configurable per user preference.

The Node.js and Express API follows a modular architecture with controller, service, and repository layers for testability. Authentication uses JWT tokens with refresh token rotation stored in HTTP-only cookies. File uploads are handled via Multer with cloud storage integration. MongoDB stores board data in a flexible document schema, with indexes on frequently queried fields like workspace ID and assignee.

A cron job system checks for approaching or overdue deadlines and triggers reminder notifications. The system also generates burndown charts and velocity metrics from completed tasks, displayed in a dashboard widget. WebSocket rooms are managed per workspace, ensuring users only receive updates relevant to their boards.

Testing covers unit tests with Jest for API logic, integration tests for database operations, and end-to-end tests using Cypress for critical user flows. The application is deployed on a VPS with PM2 process management, MongoDB replica sets for high availability, and Nginx load balancing for WebSocket scaling.`,
    stack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    github: 'https://github.com/Mahmoudlammadni',
    live: null,
    images: [
      'projects/task-management-saas/img1.png',
      'projects/task-management-saas/img2.png',
      'projects/task-management-saas/img3.png'
    ]
  },
  {
    id: 'blog-cms-api',
    title: 'Blog CMS & API',
    shortDesc: 'A headless CMS with a RESTful API backend, rich-text editor, media uploads, SEO metadata management, and a React-powered front-end consuming the API.',
    description: `This headless CMS separates content management from content presentation, providing a clean RESTful API that any front-end can consume. The Laravel backend handles all content operations including article creation, categorization, tagging, media management, user roles, and SEO metadata. The React front end demonstrates a real-world implementation consuming the same API that could power mobile apps, static sites, or third-party integrations.

The admin dashboard features a rich-text editor built with TipTap, supporting headings, lists, code blocks, image embeds, blockquotes, and link insertion. Content is stored as structured JSON in MySQL, allowing flexible rendering across different front-end frameworks. Draft and publish workflows let authors save work in progress and schedule posts for future publication. A media library organizes uploaded images and documents with thumbnails, alt text, and file size optimization.

The API follows JSON:API standards with pagination, sparse fieldsets, filtering, sorting, and eager loading controls. Endpoints are versioned and documented with OpenAPI specifications. Authentication uses Laravel Sanctum for token-based API access, with scoped permissions for authors, editors, and administrators. Rate limiting prevents abuse, and response caching via ETags reduces bandwidth.

SEO features include automatic XML sitemap generation, meta title and description fields per post, Open Graph and Twitter Card metadata injection, canonical URL management, and structured data markup for search engine enrichment. The system generates human-readable slugs from titles, with fallback handling for duplicates.

The React front end is statically generated with data fetching at build time, producing fast-loading pages that score highly on Lighthouse audits. It features category and tag archive pages, author profiles, a search interface with debounced queries, related post suggestions based on tag overlap, and a newsletter signup form. Image lazy loading and responsive breakpoints ensure optimal delivery across devices.

Database migrations with seeders provide repeatable deployment. The application includes a command-line artisan tool for common operations like cache clearing, user management, and content exports. A webhook system notifies external services when content is published or updated, enabling integration with static site generators and CDN invalidation.`,
    stack: ['Laravel', 'PHP', 'MySQL', 'React'],
    github: 'https://github.com/Mahmoudlammadni',
    live: null,
    images: [
      'projects/blog-cms-api/img1.png',
      'projects/blog-cms-api/img2.png',
      'projects/blog-cms-api/img3.png'
    ]
  },
  {
    id: 'data-analytics-dashboard',
    title: 'Data Analytics Dashboard',
    shortDesc: 'An internal analytics platform with Python data pipelines, chart visualizations, CSV/Excel export, filterable reports, and role-based access control for teams.',
    description: `This internal analytics platform transforms raw business data into actionable insights through automated pipelines, interactive visualizations, and exportable reports. Built for teams that need real-time access to key performance indicators without waiting for manual spreadsheet generation, the dashboard consolidates data from multiple sources into a single unified view.

The data pipeline is written in Python using Pandas for transformation and validation. Scheduled ETL jobs extract data from CSV uploads, database queries, and third-party API integrations. Pipelines handle cleaning, deduplication, type casting, and anomaly detection, flagging outliers for manual review before they enter the reporting database. Processed data is stored in PostgreSQL with materialized views for commonly accessed aggregations, reducing query times from seconds to milliseconds.

The PHP backend serves API endpoints that the React-like front end consumes. Users can build custom dashboards by dragging chart widgets onto a grid canvas, configuring data sources, time ranges, aggregation functions, and visualization types. Supported chart types include line, bar, area, pie, heatmap, scatter plots, and summary tables. All charts are rendered using Chart.js with responsive resizing and interactive tooltips.

Filtering capabilities allow slicing data by date range, department, region, product line, or any dimension available in the dataset. Filters cascade automatically — selecting a region narrows the available departments to those operating there. Users can save filter presets and share dashboard configurations with team members.

Export functionality generates CSV and Excel files preserving the current filter and sorting state. Scheduled report delivery emails PDF snapshots of dashboards to specified recipients on daily, weekly, or monthly intervals. A report builder lets non-technical users create tabular reports by selecting columns, applying filters, and choosing sort order without writing SQL.

Access control uses role-based permissions with viewer, analyst, and admin tiers. Audit logs track every query, export, and dashboard modification with user attribution. Row-level security ensures managers only see data for their teams. The system supports multi-tenant isolation for organizations using shared infrastructure.

The dashboard has been adopted by three internal teams and reduced weekly reporting effort from six hours to under thirty minutes. Performance optimization includes query result caching, database connection pooling, and lazy loading of off-screen chart data.`,
    stack: ['Python', 'PHP', 'PostgreSQL', 'Chart.js'],
    github: 'https://github.com/Mahmoudlammadni',
    live: null,
    images: [
      'projects/data-analytics-dashboard/img1.png',
      'projects/data-analytics-dashboard/img2.png',
      'projects/data-analytics-dashboard/img3.png'
    ]
  },
  {
    id: 'real-time-chat-app',
    title: 'Real-Time Chat App',
    shortDesc: 'A messaging platform with private and group conversations, online indicators, typing feedback, file sharing, and message persistence using MongoDB.',
    description: `This real-time messaging application delivers instant communication with a focus on reliability, scalability, and user experience. Supporting both private one-on-one conversations and group chats with unlimited participants, the platform handles message delivery, read receipts, typing indicators, online presence, and file attachments in a seamless interface.

The React front end maintains an optimistic UI where messages appear instantly while being persisted to the server in the background. Chat list ordering updates based on recent activity, and unread message counts display on conversation badges. Messages support text, emoji reactions, inline images, code blocks with syntax highlighting, and file attachments with progress indicators during upload. A search interface indexes message content and filenames, returning results grouped by conversation with highlighted matches.

Group chat management includes participant addition and removal, group name and photo customization, admin role assignment, and mute notifications per conversation. Users can forward messages to other conversations and reply inline to specific messages with quoted context. Read receipts show which team members have seen each message, with timestamps on hover.

The Node.js backend with Socket.io manages persistent WebSocket connections through an event-driven architecture. Each connection authenticates via JWT and joins Redis-backed rooms for their conversations. Message delivery follows an at-least-once paradigm with sequencing to prevent duplicates. When a user reconnects after disconnection, missed messages are batched and delivered in chronological order.

MongoDB stores messages in a capped collection per conversation for efficient time-range queries. Indexes on conversation ID and timestamp enable fast pagination with cursor-based queries. Message history is accessible from the first message, with infinite scroll loading earlier messages in batches of fifty. Deleted messages are soft-marked to preserve conversation continuity.

Online presence uses heartbeats every thirty seconds with a Redis pub-sub system broadcasting status changes to relevant rooms. A user typing indicator debounces input events, clearing after two seconds of inactivity. File uploads are processed through a dedicated microservice handling validation, virus scanning, compression, and cloud storage with CDN delivery.

The UI adapts to different screen sizes, collapsing to a mobile-friendly layout on small screens with a slide-out conversation list. Keyboard shortcuts accelerate common tasks, and notification preferences sync across sessions. The application achieves sub-hundred-millisecond message delivery latency under normal network conditions.`,
    stack: ['React', 'Node.js', 'MongoDB', 'WebSocket'],
    github: 'https://github.com/Mahmoudlammadni',
    live: null,
    images: [
      'projects/real-time-chat-app/img1.png',
      'projects/real-time-chat-app/img2.png',
      'projects/real-time-chat-app/img3.png'
    ]
  },
  {
    id: 'school-management-system',
    title: 'School Management System',
    shortDesc: 'A complete ERP for schools — student registration, grade tracking, timetable management, parent portal, and automated report card generation with PDF exports.',
    description: `This comprehensive school management system digitizes all administrative and academic operations for educational institutions. Designed to replace disparate paper-based and spreadsheet workflows, the platform integrates student records, academic tracking, scheduling, communication, and reporting into a single cohesive application.

The student lifecycle module handles enrollment from application through graduation. Registration captures demographic data, medical information, guardian details, and academic history. Each student receives a unique identifier linked to their class, section, and academic year. Attendance tracking supports daily entry with multiple statuses (present, absent, late, excused), generating monthly summaries and notifying guardians via email when absences exceed configurable thresholds.

Grade management supports customizable grading scales, weighted assessments, term-based report periods, and cumulative GPA calculations. Teachers enter scores through a streamlined interface showing their assigned courses and student rosters. The system automatically calculates final grades weighted by assignment categories. Progress reports compare individual performance against class averages with visual trend charts spanning the academic year.

Timetable scheduling uses a constraint-based algorithm that prevents teacher and room conflicts. Users can generate timetables for individual students, classes, or teachers, with period substitutions handled through an approval workflow. Room and resource booking includes equipment tracking and availability calendars.

The parent portal provides guardians with read-only access to their children's grades, attendance records, timetable, fee payment status, and school announcements. Communication features include direct messaging with teachers and administrative staff, mass notification broadcasts for school closures or events, and automated reminders for fee due dates and parent-teacher conference scheduling.

Report card generation compiles grades, attendance, teacher comments, and conduct evaluations into professionally formatted PDF documents. The system supports multiple report templates customizable with school branding and language preferences. Batch generation produces reports for entire classes with a single click, and records are archived for historical access.

Financial management tracks fee collection, invoice generation, payment tracking with partial payment support, and outstanding balance reporting. Integration with local payment gateways enables online fee collection. The system also manages library operations including book cataloging, check-in and checkout with due date tracking, fine calculation, and reservation management.

Built with Laravel and MySQL, the system handles concurrent access from hundreds of teachers, administrators, and parents. Eloquent relationships model the complex domain with academic terms, course enrollments, and grade records. Caching and database indexing ensure responsive page loads even during peak usage periods like exam result publication days.`,
    stack: ['Laravel', 'MySQL', 'JavaScript', 'PDF'],
    github: 'https://github.com/Mahmoudlammadni',
    live: null,
    images: [
      'projects/school-management-system/img1.png',
      'projects/school-management-system/img2.png',
      'projects/school-management-system/img3.png'
    ]
  }
];
