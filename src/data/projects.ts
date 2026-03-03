export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  problem: string;
  architecture: string;
  technicalDecisions: string[];
  challenges: string[];
  security: string[];
  learnings: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
}

export const projects: Project[] = [
  {
    slug: "al-bayadh",
    title: "AL BAYADH",
    shortDescription: "A full-scale e-commerce platform with comprehensive user, offer, and review management.",
    problem: "There was a need for a robust e-commerce platform with a user-centric UI/UX and scalable backend to handle product offerings, reviews, and user management efficiently.",
    architecture: "The application uses Next.js and Tailwind CSS for a scalable frontend, with Express.js and MongoDB serving as the robust backend API. State management is handled by Zustand, and images are managed via Cloudinary.",
    technicalDecisions: [
      "Designed UI/UX workflows in Figma before implementation to ensure consistent design patterns.",
      "Used Next.js and Tailwind CSS for rapid, responsive frontend development.",
      "Implemented Zustand for lightweight, fast global state management instead of Redux.",
      "Utilized Express.js and MongoDB for the backend to allow flexible data schemas for products and users."
    ],
    challenges: [
      "Building seamless user authentication and access control across the entire platform.",
      "Managing complex real-time updates for offers and user ratings/reviews.",
      "Configuring and deploying the application across AWS EC2 and Vercel environments."
    ],
    security: [
      "Secure user authentication and session handling.",
      "Role-based access control (RBAC) separating admins from regular users.",
      "Form validation on both client and server sides to prevent malicious input."
    ],
    learnings: [
      "Gained deep experience in end-to-end full-stack e-commerce architecture.",
      "Learned to coordinate frontend and backend deployments across Vercel and AWS EC2.",
      "Improved skills in designing intuitive UX workflows from scratch."
    ],
    techStack: ["Next.js", "React", "Tailwind CSS", "Zustand", "Node.js", "Express.js", "MongoDB", "Cloudinary", "AWS EC2", "Vercel"],
    githubUrl: "",
    liveUrl: "https://www.shopalbayadh.com/", // Live link implied in resume but no URL provided
  },
  {
    slug: "cockroach-creatives",
    title: "COCKROACH CREATIVES",
    shortDescription: "A dynamic portfolio and project management platform built for a creative agency.",
    problem: "A creative agency required a custom platform to showcase their design work dynamically and capture client inquiries seamlessly, replacing static portfolio solutions.",
    architecture: "Built as a full-stack Next.js application, utilizing the App Router for SEO-optimized public pages and secure API routes for admin functions. MongoDB acts as the primary data store, tightly integrated with Cloudinary for handling heavy image assets.",
    technicalDecisions: [
      "Chosen Next.js with App Router to leverage Server Components and dynamic routing for optimal SEO.",
      "Integrated Cloudinary for advanced image handling (multi-image support, optimized delivery, responsive previews).",
      "Built a custom admin dashboard for real-time project updates and portfolio management.",
      "Automated client inquiries using email and WhatsApp integration."
    ],
    challenges: [
      "Optimizing the delivery of high-resolution creative assets without impacting page load speeds.",
      "Building a secure, custom authentication flow for the admin management portal.",
      "Structuring the database to handle flexible project details and varying numbers of associated images."
    ],
    security: [
      "Secure admin authentication protecting project management endpoints.",
      "Protected API routes restricting unauthorized creation, editing, or deletion of projects.",
      "Secure handling of environment variables for Cloudinary and email integrations."
    ],
    learnings: [
      "Mastered Cloudinary's API for complex media management within a Next.js environment.",
      "Deepened understanding of SEO optimization techniques using Next.js metadata and OpenGraph tags.",
      "Learned how to effectively integrate third-party communication tools (WhatsApp, Email) into web forms."
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Cloudinary", "Vercel"],
    githubUrl: "",
    liveUrl: "#", // Live link implied in resume but no URL provided
  },
  {
    slug: "Task-manager",
    title: "Task Manager",
    shortDescription: "A real-time collaborative task management platform using WebSockets.",
    problem: "Developed a real-time task manager as an interview task to demonstrate full-stack capabilities, live synchronization, and robust authentication.",
    architecture: "The application leverages a Next.js frontend with an Express.js backend. Socket.io handles real-time data synchronization. MongoDB stores application data persistently, and JWT secures the authentication flows.",
    technicalDecisions: [
      "Used Socket.io for bidirectional real-time communication between clients and server.",
      "Adopted Next.js and Express.js to keep the entire stack in JavaScript/TypeScript.",
      "Utilized JWT for stateless, secure user authentication.",
      "Deployed the frontend on Vercel and the backend on Render for decoupled scaling."
    ],
    challenges: [
      "Managing real-time state synchronization across multiple connected clients.",
      "Ensuring low-latency WebSocket connections and reliable fallbacks.",
      "Handling secure authentication handshakes over WebSockets."
    ],
    security: [
      "Stateless JWT authentication securing both REST endpoints and WebSocket channels.",
      "Data validation on the Express backend before broadcasting updates.",
      "CORS configuration locking down API access to the Vercel frontend domain."
    ],
    learnings: [
      "Deepened understanding of real-time communication protocols and Socket.io.",
      "Gained experience in structuring scalable MERN applications with real-time requirements.",
      "Learned how to securely authenticate WebSocket connections."
    ],
    techStack: ["Next.js", "Express.js", "Socket.io", "MongoDB", "JWT", "Vercel", "Render"],
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    slug: "travel-trek",
    title: "Travel Trek",
    shortDescription: "A portfolio website for a travel agency showcasing resorts and tour packages in South India.",
    problem: "A travel agency needed a modern, performant web presence to list their resorts and curated tour packages for Kerala, Karnataka, and Tamil Nadu.",
    architecture: "The website is built using Next.js for high performance and SEO. MongoDB manages the dynamic content for resorts and packages. Cloudinary is integrated for serving optimized, high-quality images of the destinations.",
    technicalDecisions: [
      "Elected Next.js to provide excellent SEO capabilities essential for a travel agency.",
      "Used MongoDB to flexibly store diverse tour packages and resort amenities.",
      "Integrated Cloudinary to automatically handle image resizing, compression, and global CDN delivery.",
      "Secured admin endpoints with JWT authentication."
    ],
    challenges: [
      "Designing an intuitive UI that beautifully showcases high-resolution imagery without sacrificing performance.",
      "Structuring database schemas to support varied pricing and package details across different states.",
      "Implementing an efficient search and filtering interface for destinations."
    ],
    security: [
      "JWT-based authentication protecting the admin panel.",
      "Secure transmission of media uploads using Cloudinary's signed URLs.",
      "Validation of user inquiries to prevent spam."
    ],
    learnings: [
      "Improved skills in designing media-heavy, visually appealing interfaces.",
      "Gained practical experience integrating third-party media APIs (Cloudinary) into Next.js applications.",
      "Enhanced ability to model complex, real-world data like travel itineraries in NoSQL."
    ],
    techStack: ["Next.js", "MongoDB", "Cloudinary", "JWT", "Vercel"],
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    slug: "dude-mens-clothing",
    title: "DUDE MEN'S CLOTHING",
    shortDescription: "A fully featured e-commerce web application running on an MVC architecture with robust backend operations.",
    problem: "The goal was to build a complete, smooth shopping experience specifically tailored for men's clothing (sizes S to 4XL), handling everything from cart management to secure checkout.",
    architecture: "An Express.js and Node.js backend following the MVC (Model-View-Controller) design pattern. MongoDB is used for persistent storage, and EJS provides dynamic server-side HTML rendering. The deployment is hosted on Render.",
    technicalDecisions: [
      "Adopted the MVC pattern to ensure clean separation between data parsing, business logic, and view rendering.",
      "Used EJS for dynamic views rather than a separate SPA frontend to simplify architecture and speed up development.",
      "Integrated Razorpay to handle secure, seamless transaction processing in the Indian market.",
      "Utilized Bcrypt and Crypto for robust password encryption and data security."
    ],
    challenges: [
      "Implementing advanced shopping cart features like coupon support and dynamic wishlists across sessions.",
      "Building an efficient search and filtering system for the product catalog.",
      "Managing proper cookie and session states to keep users authenticated during the checkout flow."
    ],
    security: [
      "Robust password encryption utilizing Bcrypt.",
      "Secure user authentication implemented via Cookies and server-side Sessions.",
      "Secure webhook/callback handling for Razorpay payment processing."
    ],
    learnings: [
      "Gained comprehensive knowledge of the MVC pattern in Express applications.",
      "Learned the intricacies of building and managing stateful shopping carts and checkout processes.",
      "Gained exposure to integrating robust third-party payment gateways like Razorpay."
    ],
    techStack: ["Node.js", "Express", "MongoDB", "EJS", "Bootstrap", "CSS3", "Razorpay", "Render"],
    githubUrl: "#", // GitHub link implied
    liveUrl: "#", // Live link implied
  }
];
