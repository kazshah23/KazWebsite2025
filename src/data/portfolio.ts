export const portfolioData = {
  personal: {
    name: "Kazmain Shah",
    location: "Hoffman Estates, Illinois",
    email: "kazcareers@gmail.com",
    profileImage: "/images/LinkedinKaz2.jpg",
    resume: "/Kazmain_Resume_2025.pdf",
    tagline: "Full-Stack Developer | Data Science Enthusiast | Cloud Computing Expert",
    bio: "Passionate about architecting and optimizing core infrastructure, crafting efficient and secure server-side systems with a focus on data storage, organization, and analytics."
  },
  
  education: [
    {
      id: 1,
      institution: "University of Illinois Urbana-Champaign",
      degree: "Bachelor of Science",
      field: "Computer Science + Economics",
      graduation: "December 2024",
      gpa: "3.65",
      focus: "Data storage, organization, and analytics",
      current: false
    },
    {
      id: 2,
      institution: "University of Illinois Urbana-Champaign",
      degree: "Master of Science",
      field: "Computer Science",
      focus: "Advanced topics in Data Science, Cloud Computing, and AI-driven insights",
      expectedGraduation: "December 2025",
      gpa: "4.0",
      current: true
    }
  ],
  
  experience: [
    {
      id: 1,
      company: "PicksCity",
      position: "Product Engineer",
      type: "Full-time",
      period: "June 2025 - August 2025",
      responsibilities: [
        "Redesigned the business into a subscription-based marketplace that simplified complex sports analytics data into simple performance metrics, increasing user engagement by 75%",
        "Built an automated pick tracking system processing 500+ daily game outcomes by integrating Odds API and ESPN API, achieving 99.9% tracking accuracy",
        "Designed and deployed RESTful APIs handling 10,000+ daily API calls to support user submissions, subscription handling, and pick validation logic",
        "Built a fully relational database in Supabase supporting 1,000+ concurrent users with real-time updates for accounts, pick history, and subscriptions"
      ],
      technologies: ["React", "Next.js", "Supabase", "REST APIs", "Railway", "Vercel", "Odds API", "ESPN API"]
    },
    {
      id: 2,
      company: "National Futures Association (NFA)",
      position: "Software Engineer Intern",
      type: "Internship",
      period: "May 2024 - August 2024",
      responsibilities: [
        "Modernized legacy ASP.NET applications by migrating to .NET Core framework, improving system performance by 40% and reducing technical debt",
        "Developed and deployed Python-based automation scripts to streamline regulatory report generation workflows, reducing manual processing time by 35%",
        "Designed and implemented a new SQL table processing 100,000+ daily compliance records, improving report generation speed by 45%",
        "Automated daily workflows that previously required 20+ hours of manual work weekly, enabling team to focus on higher-value tasks"
      ],
      technologies: ["Python", "SQL", ".NET Core", "ASP.NET", "AWS S3", "AWS Lambda", "Automation", "Compliance Systems"]
    },
    {
      id: 3,
      company: "Medline Industries",
      position: "Software Engineer Intern",
      type: "Internship",
      period: "May 2023 - August 2023",
      responsibilities: [
        "Designed and implemented an XML Messaging Tool for the Warehouse Management System, reducing error resolution time by 60%",
        "Optimized SQL data flows processing 50,000+ daily transactions, cutting query execution time by 50%",
        "Reduced system downtime incidents by 30% through proactive monitoring and integration improvements",
        "Achieved 95% user adoption rate by incorporating feedback from 25+ warehouse operators into tool design"
      ],
      technologies: ["Java", "SOAP", "HTTP", "XML", "SQL", "Warehouse Management Systems"]
    },
    {
      id: 4,
      company: "Career Advancement Exchange",
      position: "Software Development Lead",
      type: "Internship",
      period: "March 2023 - August 2023",
      responsibilities: [
        "Managed and mentored a 5-person development team to build and deploy 20+ client websites using React and AWS Amplify",
        "Delivered projects 25% faster than initial estimates through agile methodology and efficient resource allocation",
        "Improved client satisfaction scores by 30% through iterative design sessions and UI/UX enhancements",
        "Reduced deployment time by 40% by implementing automated CI/CD pipelines and testing workflows"
      ],
      technologies: ["React", "AWS Amplify", "Figma", "Team Leadership", "UI/UX Design"]
    },
    {
      id: 5,
      company: "University of Illinois Urbana-Champaign",
      position: "IT Help Desk",
      type: "Part-time",
      period: "August 2022 - December 2023",
      responsibilities: [
        "Resolved 200+ monthly technical issues across hardware, software, and network systems with 98% first-call resolution rate",
        "Supported 50+ professors with data storage solutions, reducing file access time by 35% through workflow optimization",
        "Maintained 99.5% uptime for critical academic infrastructure serving 500+ faculty members",
        "Streamlined ticketing system that improved response time by 45% and increased user satisfaction ratings"
      ],
      technologies: ["Technical Support", "Network Administration", "Hardware Troubleshooting", "Data Storage Solutions"]
    }
  ],
  
  skills: {
    backend: {
      title: "Backend Development",
      description: "Passionate about architecting and optimizing core infrastructure, crafting efficient and secure server-side systems",
      technologies: ["C++", "Java", "Python", "MongoDB", "SQL", "Flask"]
    },
    frontend: {
      title: "Web Development",
      description: "Self-taught, fluent in both frontend and backend technologies, interested in full-stack development",
      technologies: ["React", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "SASS/SCSS", "Tailwind CSS"]
    },
    tools: {
      title: "Tools & Methodologies",
      items: [
        {
          name: "Agile Development",
          description: "Experience as manager and team member, familiar with iterative development cycles"
        },
        {
          name: "Git",
          description: "Experienced in repository management, branching/merging strategies, conflict resolution"
        },
        {
          name: "Clean Coding",
          description: "Emphasizes writing clean, organized code for maintainability and collaboration"
        }
      ]
    },
    technical: ["Python", "JavaScript", "TypeScript", "C++", "Java", "React", "Next.js", "Node.js", 
                "MongoDB", "SQL", "Flask", "FastAPI", "Git", "Docker", "AWS", "Data Structures", 
                "Algorithms", "Machine Learning", "AI", "Cloud Computing"]
  },
  
  projects: [
    {
      id: 1,
      title: "Automated T-Shirt Business Pipeline",
      date: "January 2025",
      description: "Built an end-to-end automated e-commerce pipeline using a single prompt to generate, produce, and ship custom t-shirt designs",
      technologies: ["AI", "E-Commerce", "Flask", "FastAPI", "OpenAI DALL-E", "Printful API", "Etsy API", "MongoDB"],
      features: [
        "Single-prompt workflow: DALL-E generates t-shirt design from text prompt",
        "Automated Printful integration to create physical products with generated designs",
        "Seamless Etsy listing creation with product mockups and AI-generated descriptions",
        "Fully automated order fulfillment: when customer orders on Etsy, Printful handles production and shipping",
        "End-to-end automation from design idea to delivered product with zero manual intervention",
        "API chaining system that feeds outputs from one service as inputs to the next",
        "Real-time order tracking and inventory management"
      ],
      github: "https://github.com/kazshah23/AI-Ecommerce-Automation",
      featured: true,
      category: "ai"
    },
    {
      id: 2,
      title: "Openflights Data Analysis",
      date: "December 2022",
      description: "Uses OpenFlights dataset to create a graph of connected airports and routes using adjacency list representation",
      technologies: ["C++", "Data Structures", "Algorithms"],
      features: [
        "Shortest path algorithms between airports",
        "Busiest airports analysis",
        "Connected components analysis"
      ],
      github: "https://github.com/RitulSoni/Open-Flights-Data-Project",
      featured: true,
      category: "data"
    },
    {
      id: 3,
      title: "Labyrinth Solver",
      date: "March 2022",
      description: "Uses randomized Prim's algorithm to generate mazes and BFS to solve them",
      technologies: ["C++", "Algorithms", "BFS Traversal", "RNG", "Disjoint Sets"],
      features: [
        "Maze generation using randomized Prim's algorithm",
        "BFS traversal for pathfinding",
        "Visual representation using PNG library",
        "Disjoint set data structure for connectivity"
      ],
      github: "https://github.com/kazshah23/Labryinth-Solver",
      featured: true,
      category: "algorithms"
    },
    {
      id: 4,
      title: "Mosaic Maker",
      date: "May 2023",
      description: "Creates mosaics using microservices architecture",
      technologies: ["Python Flask", "Distributed Systems", "C", "Algorithms", "KDTree"],
      features: [
        "Image resizing with PIL",
        "Color matching using KDTree",
        "Tile placement algorithms",
        "Modular HTTP request system",
        "Parallel processing with microservices"
      ],
      demo: "https://youtu.be/wN2gpYGeuT4",
      featured: true,
      category: "systems"
    },
    {
      id: 5,
      title: "Basketball Shot Tracker",
      date: "October 2024",
      description: "Real-time basketball performance analytics system using computer vision to track shots and analyze shooting patterns",
      technologies: ["Python", "YOLOv8", "DeepSORT", "PyQt5", "OpenCV", "Computer Vision"],
      features: [
        "Real-time shot detection using YOLOv8 object recognition",
        "Player and ball tracking with DeepSORT algorithm",
        "Automatic shot outcome classification (make/miss)",
        "Trajectory analysis for shooting form feedback",
        "Live performance metrics dashboard",
        "Shooting accuracy trends and heat maps",
        "Instant feedback system for training optimization"
      ],
      github: "https://github.com/Sashwat22/basketballTracker",
      demo: "/images/BasketballTracker.png",
      featured: true,
      category: "ai"
    },
    {
      id: 6,
      title: "Healthcare Marketplace Analysis",
      date: "December 2024",
      description: "Data-driven case study analyzing 266,340 shift offers to uncover why 96% of $16.4M potential revenue remains unclaimed",
      technologies: ["Python", "Data Analysis", "Statistical Modeling", "Chart.js", "Product Strategy"],
      features: [
        "Analyzed 266K+ healthcare shift records using Python vanilla",
        "Identified 5.58 price elasticity coefficient for shift claims",
        "Discovered 87% workforce engagement gap",
        "Proposed dynamic pricing algorithm to capture lost revenue",
        "Created data visualizations revealing 10x performance gap between facilities",
        "Developed 4 strategic solutions: dynamic pricing, smart notifications, shift bundling, worker activation",
        "Projected revenue increase scenarios from 4.9% to 9.8% claim rate"
      ],
      demo: "/KazmainShah_CHCaseStudy.pdf",
      featured: true,
      category: "data"
    },
    {
      id: 7,
      title: "Dallas Mavericks Dashboard",
      date: "September 2024",
      description: "Interactive Tableau dashboard analyzing multiple seasons of NBA team and player performance metrics",
      technologies: ["Tableau", "Data Visualization", "SQL", "Statistical Analysis", "Sports Analytics"],
      features: [
        "Analyzed multiple seasons of player and team performance data",
        "Integrated comprehensive stats: points, rebounds, assists, shooting efficiency",
        "Dynamic filtering by player, season, and game type",
        "Created visualizations revealing performance trends and patterns",
        "Highlighted standout performances and clutch moments",
        "Compared individual contributions to team success metrics",
        "Tracked win-loss records with performance correlations"
      ],
      featured: false,
      category: "data"
    },
    {
      id: 8,
      title: "Sports Picks Marketplace Transformation",
      date: "June 2025",
      description: "Transformed picks platform into subscription marketplace with 75% user growth",
      technologies: ["Product Strategy", "API Integration", "Business Analytics", "User Research", "Marketplace Design"],
      features: [
        "Transformed traditional sports picks platform to subscription-based marketplace",
        "Simplified complex sports analytics data into easy-to-read performance metrics",
        "Integrated Odds API and ESPN API for real-time win/loss tracking",
        "Achieved 99.9% tracking accuracy with automated systems",
        "Attracted younger demographic through modern UX redesign",
        "Improved user trust with transparent performance metrics",
        "Streamlined creator monetization with subscription model"
      ],
      featured: true,
      category: "systems"
    },
    {
      id: 9,
      title: "Linked List Discovery",
      date: "November 2022",
      description: "Robust implementation of doubly linked list data structure",
      technologies: ["C++", "Algorithms", "Data Structures"],
      features: [
        "Doubly linked list with head/tail pointers",
        "List iterators for traversal",
        "Memory management with destroy() function",
        "Insertion at front/back",
        "List splitting and reversal",
        "Merge sort algorithm",
        "MergeWith function for sorted lists"
      ],
      github: "https://github.com/kazshah23/Linked-List-Discovery",
      featured: false,
      category: "data-structures"
    }
  ],
  
  services: [
    {
      id: 1,
      title: "Full-Stack Development",
      description: "End-to-end web application development with modern frameworks and best practices",
      icon: "code"
    },
    {
      id: 2,
      title: "Backend Architecture",
      description: "Designing and implementing scalable, secure server-side systems and APIs",
      icon: "server"
    },
    {
      id: 3,
      title: "Data Science & Analytics",
      description: "Leveraging data for insights using machine learning and statistical analysis",
      icon: "chart"
    },
    {
      id: 4,
      title: "Cloud Solutions",
      description: "Deploying and managing applications on cloud platforms with optimization",
      icon: "cloud"
    }
  ],
  
  social: {
    github: "https://github.com/kazshah23",
    linkedin: "https://www.linkedin.com/in/kazshah/",
    email: "kazcareers@gmail.com"
  }
};