export const projects = [
  {
    id: "circlek",
    slug: "circlek",
    title: "Circle K LIFT Platform",
    shortDescription:
      "Maintaining and shipping new features for Circle K's legacy LIFT Platform, focusing on its cashier-facing and customer-facing screens.",
    image: "/images/mockups/CK.webp",
    mockup: "/images/mockups/CK.webp",
    heroMockup: "/images/mockups/CK.webp",
    logo: "/images/ck-logo.png",
    technologies: ["Java Springboot", "AWS", "Azure", "Terraform", "Rabbit MQ", "Redis" ,"ETL", "Redshift", "Liquibase", "ContentStack", "Java Swing", "Java Web Fx", "Angular", "Grafana"],
    problem:
      "The LIFT Platform is a legacy system that cashiers and customers rely on every day at Circle K. Because it sits at the point of sale, the screens people use must stay dependable while the business keeps asking for new capabilities, which makes every change to a long-lived codebase a careful one.",
    solution:
      "I help maintain and ship new features for the LIFT Platform, specifically its cashier-facing and customer-facing screens. My work covers fixing issues in existing flows and delivering new functionality without disrupting the people who use the platform in stores.",
    challenges: [
      "Working within a legacy codebase while delivering new features safely",
      "Keeping cashier-facing and customer-facing screens consistent and dependable",
      "Shipping changes without disrupting day-to-day store operations",
    ],
    outcomes: [
      "Actively maintaining the cashier-facing and customer-facing screens of the LIFT Platform",
      "Continuously shipping new features to the platform",
    ],
    screenshots: [],
    role: "Junior Java Cloud Engineer",
    duration: "Ongoing",
    team: "Product team",
  },
  {
    id: "yamaha",
    slug: "yamaha",
    title: "Dealer Network Development",
    shortDescription:
      "A centralized ticketing and support platform for Yamaha Philippines, enhancing communication efficiency across its nationwide dealer network.",
    image: "/images/DND.png",
    mockup: "/images/mockups/DnD.webp",
    heroMockup: "/images/mockups/projects/DnD.webp",
    logo: "/images/yamaha.png",
    technologies: [
      "Java SpringBoot",
      "React.js",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "AWS",
    ],
    problem:
      "Maintaining Yamaha’s brand image is critical, yet dealers previously lacked a structured way to report issues that directly affected branding and customer perception—such as color fading, damaged signage, faulty appliances, and other visual or operational concerns at dealer locations. Before the system was introduced, Yamaha Philippines relied on a manual and fragmented ticketing process, resulting in delayed responses, misplaced reports, and limited visibility into issue status and resolution timelines. With no standardized reporting workflow, dealers struggled to escalate branding concerns efficiently, while support teams faced challenges in prioritization, tracking, and accountability across the nationwide dealer network.",
    solution:
      "I contributed to the development of a centralized ticketing platform that streamlined the entire support workflow. The system featured real-time ticket tracking, automated priority assignment based on issue severity, and a comprehensive dashboard for monitoring dealer communications. We implemented role-based access controls to ensure dealers only saw relevant information while giving administrators full visibility.",
    challenges: [
      "Designing a scalable architecture to handle high volumes of concurrent tickets during peak periods",
      "Creating a scheduler for automated data synchronization between two different RDS",
      "Implementing data reports for each officers and managers",
      "Ensuring that each ticket is not processed twice, to avoid duplicates when two officers handle the same ticket",
      "Guaranteed data synchronization across multiple regional offices",
    ],
    outcomes: [
      "Reduced average ticket resolution time by 40%",
      "Improved dealer satisfaction scores from 3.2 to 4.5 out of 5",
      "Enabled real-time tracking of over 500 daily support requests",
      "Decreased manual data entry by 90% through automated workflows",
    ],
    screenshots: ["/images/dnd/dashboard.png","/images/dnd/ticket_filing.png","/images/dnd/area_management.png","/images/dnd/view_ticket.png","/images/DND.png"],
    role: "Backend Developer",
    duration: "3 months",
    team: "5 developers",
  },
  {
    id: "payment",
    slug: "payment",
    title: "Loyalty Point System",
    shortDescription:
      "A modular microservices platform with integrated payments and rewards, supporting user, voucher, coupon, cart, points, and notification services—powered by a flexible disbursement gateway for PayPal, Tremendous, and other providers, with voucher redemption and two-way communication.",
    image: "/images/bountiply/bountiply_dashboard.png",
    mockup: "/images/mockups/Loyalty.webp",
    heroMockup: "/images/mockups/projects/Loyalty.webp",
    logo: "/images/bountiply.png",
    technologies: [
      "SpringBoot Java",
      "MySQL",
      "PostgreSQL",
      "UnionBank API",
      "PisoPay API",
      "PayPal API",
      "Tremendous API",
      "Docker",
      "AWS EC2",
      "AWS ECR",
      "AWS ECS",
      "Spring Gateway",
      "CI/CD"
    ],
    problem:
      "The rewards platform lacked a unified and scalable payment infrastructure capable of supporting multiple payout providers while remaining compliant with financial and regulatory requirements. Users expected fast and reliable payouts, but the existing process relied heavily on manual handling, leading to delays, operational errors, and limited visibility into transaction statuses. As the user base grew, the system struggled to scale, increasing the risk of payout failures and negatively impacting user trust and overall platform efficiency.",
    solution:
      "I engineered a microservices-based payment gateway that abstracted multiple payment providers behind a unified API. The system supported PayPal, Tremendous gift cards, and direct bank transfers. It included comprehensive transaction logging, automated retry logic for failed payments, and a reconciliation system to ensure accuracy.",
    challenges: [
      "Implementing idempotent payment processing to prevent duplicate transactions",
      "Handling webhook callbacks from multiple providers with different formats",
      "Building a robust queue system for processing high-volume payouts",
      "Ensuring PCI compliance while maintaining developer experience",
    ],
    outcomes: [
      "Processed over ₱2M in reward payouts within the first year",
      "Achieved 99.9% payment success rate with automated retry logic",
      "Reduced payout processing time from 24 hours to under 5 minutes",
      "Supported 3 payment providers with a single unified API",
    ],
    screenshots: ["/images/bountiply/bountiply_loginv2.png","/images/bountiply/bountiply_dashboard.png","/images/bountiply/bountiply_user.png","/images/bountiply/bountiply_fund.png","/images/bountiply/bountiply_voucher.png","/images/bountiply/bountiply_encoding.png"],
    role: "Senior Backend Developer",
    duration: "1 Year and 5 months",
    team: "5 developers",
  },
  {
    id: "airevent",
    slug: "airevent",
    title: "Air Event Gala",
    shortDescription:
      "An engaging event creation system that enables users to design, customize, and manage interactive events with drag-and-drop interface.",
    image: "/images/air-event-page.png",
    mockup: "/images/mockups/AirEvent.webp",
    heroMockup: "/images/mockups/projects/AirEvent.webp",
    logo: "/images/air-event-logo.png",
    technologies: [
      "React",
      "Java Springboot",
      "Postgres SQL",
      "AWS EC2",
      "AWS S3",
      "GoHighLevel",
      "Stripe"
    ],
    problem:
      "During the pandemic, prolonged lockdowns significantly limited in-person interactions such as parties and events. As a result, US-based event organizers required a reliable platform to create and manage virtual galas and interactive events. However, existing solutions were often too complex for non-technical users or lacked the level of customization necessary for branded corporate events.",
    solution:
      "I played a key role as a full-stack developer in building an intuitive event creation system supported by reliable APIs, customizable features, and drag-and-drop functionality. The platform allowed event admin to customize every aspect of their event pages, schedule meetings, and host interactive activities that closely mirrored real-world experiences—from layouts to features such as live polls, Q&A sessions, games, and virtual networking rooms. Additionally, the system provided real-time attendee engagement tracking and comprehensive post-event analytics.",
    challenges: [
      "Designed and implemented reliable, optimized APIs to manage events, meetings, and agendas efficiently.",
      "Building a performant drag-and-drop editor that worked across all devices",
      "Implementing real-time synchronization for live event interactions",
      "Creating a white-label system that could match any brand's design guidelines",
    ],
    outcomes: [
      "Enabled creation of over 200 virtual events for corporate clients",
      "Achieved average attendee engagement rates of 78%",
      "Reduced event setup time by 70% compared to custom development",
      "Supported concurrent viewership of up to 10,000 attendees per event",
    ],
    screenshots: ["/images/airevent/ae_login.png","/images/airevent/ae_dashboard.png","/images/airevent/ae_event_agenda.png","/images/airevent/ae_meeting.png","/images/air-event-page.png"],
    role: "Fullstack Developer",
    duration: "5 months",
    team: "7 developers",
  },
  {
    id: "redyoos",
    slug: "redyoos",
    title: "Redyoos",
    shortDescription:
      "An AI-powered jewelry valuation platform with two-way communication and PayPal payment integration for seamless user orders.",
    image: "/images/redyoos-page.png",
    mockup: "/images/mockups/Redyoss.webp",
    logo: "/images/redyoos-logo-white.png",
    technologies: [
      "FastAPI",
      "Python",
      "Java SpringBoot",
      "React.js",
      "TensorFlow",
      "PayPal API",
      "Postgres",
    ],
    problem:
      "Traditional jewelry valuation required in-person expert assessments, which were time-consuming and inaccessible to many users. Sellers needed a quick, reliable way to get initial valuations before committing to formal appraisals or sales.",
    solution:
      "I developed key features for an AI-powered platform that provides instant preliminary jewelry valuations through image analysis. The system used computer vision to identify jewelry types, estimate material quality, and provide value ranges. I built the two-way communication module for user-expert interactions and integrated PayPal for processing premium valuation orders.",
    challenges: [
      "Training AI models to accurately identify various jewelry types and conditions",
      "Building a real-time chat system with image sharing capabilities",
      "Implementing secure payment flows for different service tiers",
      "Ensuring web and mobile app performance with heavy image processing",
    ],
    outcomes: [
      "Processed over 1000 jewelry valuations in the first 6 months",
      "Achieved 85% accuracy in preliminary value estimations",
      "Reduced user wait time from days to under 2 minutes for initial valuations",
      "Increased user conversion by 45% through instant feedback",
    ],
    screenshots: ["/images/redyoos-page.png", "/images/redyoos/mailkit.png","/images/redyoos/how_it_works.png","/images/redyoos/blog_post.png","/images/redyoos/partnerships.png"],
    role: "Backend Developer",
    duration: "5 months",
    team: "3 developers",
  },
  {
    id: "financeflow",
    slug: "financeflow",
    title: "Finance Flow",
    shortDescription:
      "A personal finance management app that helps employees break free from the paycheck-to-paycheck cycle using smart budgeting rules and automated tax calculations.",
    image: "/images/financeflow/dashboard.png",
    mockup: "/images/mockups/FinanceFlow.webp",
    logo: null,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
    ],
    problem:
      "Most employees don't survive the 9-to-5; they survive paycheck to paycheck. Without proper financial planning and money management tools, individuals struggle to allocate their income effectively, often finding themselves broke before the next payday. Many lack awareness of how much they should save, spend, or set aside for emergencies, leading to financial stress and limited ability to handle unexpected expenses or build long-term wealth.",
    solution:
      "I developed Finance Flow, a personal finance management application that implements the 75%-15%-10% budgeting rule to help users manage their income effectively. The app automatically allocates 75% of income for expenses, 15% for savings, and 10% for emergency cushion funds. It features comprehensive loan management to track debts and payment schedules, plus automated tax calculation based on the 2024 Philippine government tax brackets to help users understand their take-home pay and plan accordingly.",
    challenges: [
      "Implementing accurate Philippine tax calculations across different income brackets and employment types",
      "Designing an intuitive budgeting interface that encourages consistent financial discipline",
      "Building a flexible loan management system that handles various interest rates and payment schedules",
      "Creating visual dashboards that make complex financial data easy to understand at a glance",
    ],
    outcomes: [
      "Successfully implemented the 75-15-10 budgeting framework with automated income allocation",
      "Integrated accurate 2024 Philippine tax calculations for precise net income projections",
      "Built comprehensive loan tracking with payment schedules and interest calculations",
      "Delivered an intuitive dashboard that visualizes spending patterns and savings progress",
    ],
    screenshots: ["/images/financeflow/login.png","/images/financeflow/registration.png","/images/financeflow/dashboard.png","/images/financeflow/expenses.png","/images/financeflow/loan_tab.png","/images/financeflow/savings_tab.png","/images/financeflow/budget_config1.png","/images/financeflow/budget_config2.png"],
    role: "Full Stack Developer",
    duration: "Personal Project",
    team: "Solo",
  },
  {
    id: "ecommerce",
    slug: "ecommerce",
    title: "Raya Trading Inventory System",
    shortDescription:
      "A full-stack inventory platform designed for scalability, security, and seamless user experience across all devices.",
    image: "/images/mtx/mtx_dashboard.png",
    mockup: "/images/mockups/RayaTrading.webp",
    logo: null,
    technologies: [
      "Vanilla PHP",
      "AdminLTE",
      "MySQL",
      "Bootstrap CSS",
      "Hostinger"
    ],
    problem:
      "The client required an affordable and customizable inventory management solution. However, existing platforms were either cost-prohibitive, lacked sufficient customization options, or required significant development effort to implement.",
    solution:
      "I engineered a comprehensive inventory platform that streamlined product management, enabled secure e-wallet and multi–mode payment processing, and provided an intuitive administrative dashboard. By prioritizing SEO optimization, responsive design, and performance, the platform improved online visibility, user experience, and transaction efficiency. Core features such as real-time inventory management, order tracking, and customer analytics helped the client reduce manual operations, gain actionable business insights, and scale their operations cost-effectively.",
    challenges: [
      "Implementing secure payment processing with proper error handling",
      "Building a performant product search with filtering and pagination",
      "Creating a flexible admin interface for non-technical users",
      "Optimizing page load times for product-heavy catalogs",
    ],
    outcomes: [
      "Achieved Lighthouse performance score of 95+",
      "Supported catalogs of up to 10,000 products with sub-second search",
      "Reduced checkout abandonment by 30% through UX improvements",
      "Enabled deployment in under 1 hour with customizable templates",
    ],
    screenshots: ["/images/mtx/mtx_login.png","/images/mtx/mtx_dashboard.png","/images/mtx/mtx_inventory.png","/images/mtx/mtx_product_overview.png","/images/mtx/mtx_purchase.png","/images/mtx/mtx_reports.png"],
    role: "Full Stack Developer",
    duration: "Freelanced Project",
    team: "Solo",
  },
];

export const getProjectBySlug = (slug) => {
  return projects.find((project) => project.slug === slug);
};

export const getAllProjectSlugs = () => {
  return projects.map((project) => project.slug);
};
