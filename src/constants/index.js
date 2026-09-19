import {
    mobile,
    backend,
    creator,
    web,
    crowdinfra,
    leetvscode,
    blockpenguin
} from "../assets";

export const navLinks = [
    {
        id: "about",
        title: "About",
    },
    {
        id: "experience",
        title: "Experience",
    },
    {
        id: "work",
        title: "Education",
    },
    {
        id: "skills",
        title: "Skills",
    },
    {
        id: "por",
        title: "Leadership",
    },
    {
        id: "achievements",
        title: "Achievements",
    },
    {
        id: "projects",
        title: "Projects",
    },
    {
        id: "contact",
        title: "Contact",
    },
];

const services = [
    {
        title: "Backend & Full-Stack",
        icon: "web",
    },
    {
        title: "Information Security",
        icon: "backend",
    },
    {
        title: "Data Structures & Algorithms",
        icon: "mobile",
    },
];

const technologies = [
    { name: "C++", icon: "https://upload.wikimedia.org/wikipedia/commons/1/18/ISO_C%2B%2B_Logo.svg" },
    { name: "Java", icon: "https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg" },
    { name: "JavaScript", icon: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" },
    { name: "Python", icon: "https://upload.wikimedia.org/wikipedia/commons/c/c3/Python-logo-notext.svg" },
    { name: "SQL", icon: "https://upload.wikimedia.org/wikipedia/commons/8/87/Sql_data_base_with_logo.png" },
    { name: "Bash", icon: "https://upload.wikimedia.org/wikipedia/commons/8/82/Gnu-bash-logo.svg" },
    { name: "Node.js", icon: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg" },
    { name: "Express", icon: "https://upload.wikimedia.org/wikipedia/commons/6/64/Expressjs.png" },
    { name: "Spring Boot", icon: "https://upload.wikimedia.org/wikipedia/commons/7/79/Spring_Boot.svg" },
    { name: "React.js", icon: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" },
    { name: "Next.js", icon: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg" },
    { name: "Flutter", icon: "https://upload.wikimedia.org/wikipedia/commons/1/17/Google-flutter-logo.png" },
    { name: "Material UI", icon: "https://upload.wikimedia.org/wikipedia/commons/d/d4/MUI_logo.svg" },
    { name: "MongoDB", icon: "https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg" },
    { name: "MySQL", icon: "https://upload.wikimedia.org/wikipedia/en/d/dd/MySQL_logo.svg" },
    { name: "Docker", icon: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Docker_%28container_engine%29_logo.svg" },
    { name: "Jenkins", icon: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Jenkins_logo.svg" },
    { name: "Git & GitHub", icon: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Git-logo.svg" },
    { name: "Grafana", icon: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Grafana_logo.svg" },
    { name: "Vercel", icon: "https://upload.wikimedia.org/wikipedia/commons/5/5e/Vercel_logo_black.svg" },
];

const workExperiences = [
    {
        title: "Software Engineer Intern",
        company_name: "Omnissa",
        iconBg: "#1d1836",
        date: "Aug 2026 - Present",
        location: "Bengaluru, Karnataka",
        points: [
            "Developed automation scripts and integrated REST APIs for WS1 Access access-management workflows.",
            "Monitored service health using Grafana, Logz, and Prometheus; investigated issues and supported system reliability.",
            "Authored and maintained Confluence documentation for technical workflows, improving operational knowledge sharing.",
        ],
        technologies: ["Java", "Spring Boot", "Jenkins", "Logz", "Grafana", "Prometheus"],
    },
    {
        title: "Research Intern",
        company_name: "IIIT Lucknow",
        iconBg: "#383E56",
        date: "Feb 2026 - May 2026",
        location: "Lucknow, Uttar Pradesh",
        points: [
            "Co-authored a blockchain-powered EHR framework achieving 0.7-1.4s secure record retrieval latency using IPFS-based decentralized storage.",
            "Designed privacy-preserving healthcare data-sharing architecture using ABAC, CapBAC, and Zero-Knowledge Proofs, aligned with HIPAA/GDPR requirements.",
        ],
        technologies: ["IPFS", "Blockchain", "ABAC", "CapBAC"],
    },
];

const experiences = [
    {
        title: "B.Tech - Information Technology",
        company_name: "Indian Institute of Information Technology, Lucknow",
        icon: "starbucks",
        iconBg: "#1d1836",
        date: "Jul 2023 - Present",
        points: [
            "CGPA: 8.76/10",
            "Coursework: Operating Systems, DBMS, OOP, Data Structures & Algorithms, Computer Networks, Cloud Computing, Cryptography, Artificial Intelligence.",
        ],
    },
    {
        title: "Intermediate (JEE Percentile - 98.32%)",
        company_name: "Narayana Institute of Science, Ch. Sambhajinagar, India",
        icon: "school",
        iconBg: "#383E56",
        date: "2021 - 2022",
        points: [
            "Completed Intermediate education.",
            "Attained a JEE Percentile of 98.32%."
        ],
    },
    {
        title: "Matriculation - 96.2%",
        company_name: "Gurukul Olympiad School, Ch. Sambhajinagar, India",
        icon: "starbucks",
        iconBg: "#1d1836",
        date: "2016 - 2020",
        points: [
            "Completed Matriculation with an outstanding 96.2% score."
        ],
    }
];

const achievements = [
    {
        title: "Codeforces Specialist",
        subtitle: "Peak Rating: 1638",
        icon: "💻",
        points: ["Global ranks 2354, 2818, and 3375.", "Solved 1,000+ coding problems across Codeforces, CodeChef, and LeetCode."],
        link: "https://codeforces.com/profile/Tanishq_CF"
    },
    {
        title: "CodeChef 4★",
        subtitle: "Peak Rating: 1974",
        icon: "👨‍💻",
        points: ["Achieved top global ranks of 64 and 78."],
        link: "https://www.codechef.com/users/Tanishq__"
    },
    {
        title: "LeetCode Knight",
        subtitle: "Rating: 1,804",
        icon: "🚀",
        points: ["Solved 1,000+ problems. Knight badge holder."],
        link: "https://leetcode.com/u/Tanishq__/"
    },
    {
        title: "Hackofiesta 2025",
        subtitle: "Runner-up 🥈",
        icon: "🏅",
        points: ["Runner-up at Hackofiesta 2025 with CrowdInfra — a crowdsourced infrastructure demand-mapping platform."],
    },
    {
        title: "AGDT Extension Hackathon",
        subtitle: "Runner-up 🥈",
        icon: "🏅",
        points: ["Runner-up at AGDT Extension Hackathon with LeetVSCode — a Chrome extension integrating coding platforms with VS Code."],
    },
    {
        title: "SecuriQuest Winner",
        subtitle: "1st Prize (May 2024)",
        icon: "🏆",
        points: ["Won 1st prize at SecuriQuest, organized by AXIOS Infosec Wing."],
    },
    {
        title: "TryHackMe OWASP Badge",
        subtitle: "Cybersecurity Certified",
        icon: "🛡️",
        points: ["Earned the OWASP Badge on TryHackMe."],
        link: "https://tryhackme.com/p/tanishqaswar2005"
    },
    {
        title: "Hacktoberfest 2024",
        subtitle: "Open Source Contributor",
        icon: "🌟",
        points: ["Contributed to the Foodie delivery system and led frontend improvements."],
        link: "https://github.com/M-ayank2005/Foodie"
    },
];

const certifications = [
    {
        title: "Advanced DSA Course",
        issuer: "IIT Kharagpur & Evolve",
        icon: "🎓",
    },
    {
        title: "Blockchain Basics",
        issuer: "Cyfin Updraft",
        icon: "⛓️",
    },
    {
        title: "Docker Basics",
        issuer: "Google Cloud",
        icon: "🐳",
    },
];

const projects = [
    {
        name: "CrowdInfra",
        description:
            "Hackofiesta 2025 Runner-up. Architected a scalable Vercel edge system for real-time geospatial interactions and stress-tested 5,000+ daily events via concurrent API load simulation. Implemented 5+ REST APIs with MongoDB geospatial indexing for nearby demand discovery. Integrated Gemini API for multi-step feasibility reasoning and demand-trend prediction.",
        tags: [
            { name: "Next.js & Node.js", color: "blue-text-gradient" },
            { name: "Express & MongoDB", color: "green-text-gradient" },
            { name: "JWT", color: "pink-text-gradient" },
            { name: "Google Maps & Gemini API", color: "orange-text-gradient" },
        ],
        image: crowdinfra,
        source_code_link: "https://github.com/TanishqAswar/CrowdInfra",
        live_link: "https://infra-crowd.vercel.app/landing",
    },
    {
        name: "LeetVSCode",
        description:
            "AGDT Extension Hackathon Runner-up. Engineered a Chrome extension integrating 3+ coding platforms (LeetCode, Codeforces, HackerRank) with local VS Code for automated driver-code and test-case generation. Reduced manual setup time by 70% using Gemini API for AI-assisted code scaffolding. Implemented subscription-based premium model with Razorpay SDK.",
        tags: [
            { name: "Chrome APIs", color: "blue-text-gradient" },
            { name: "Node.js", color: "green-text-gradient" },
            { name: "Gemini API", color: "pink-text-gradient" },
            { name: "Razorpay SDK", color: "orange-text-gradient" },
            { name: "React & MongoDB", color: "blue-text-gradient" },
        ],
        image: leetvscode,
        source_code_link: "https://github.com/TanishqAswar/LeetVSCode",
        live_link: "",
    },
    {
        name: "MedEcos",
        description:
            "Developed Android and web healthcare apps with 5 role-based dashboards and 17 modules spanning medicines, appointments, Health Vault, labs, billing, and teleconsultation. Integrated Gemini Vision AI, Vaidya AI, ABDM/ABHA, and Brevo APIs with 10 MongoDB models. Shipped signed Android APK v1.0.2 for 3 CPU architectures using Shorebird OTA, GitHub Actions CI/CD.",
        tags: [
            { name: "Flutter", color: "blue-text-gradient" },
            { name: "Node.js & MongoDB", color: "green-text-gradient" },
            { name: "Gemini AI", color: "pink-text-gradient" },
            { name: "Agora SDK & Shorebird OTA", color: "orange-text-gradient" },
        ],
        image: blockpenguin,
        source_code_link: "https://github.com/TanishqAswar",
        live_link: "",
    },
];

export const socialLinks = [
    { label: "GitHub",   href: "https://github.com/TanishqAswar",            icon: "🐙" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/TanishqAswar/",   icon: "💼" },
    { label: "Codeforces", href: "https://codeforces.com/profile/Tanishq_CF", icon: "💻" },
    { label: "LeetCode", href: "https://leetcode.com/u/Tanishq__/",           icon: "🧩" },
    { label: "Email",    href: "mailto:tanishqaswar2005@gmail.com",            icon: "✉️" },
    { label: "Phone",    href: "tel:+919503284589",                            icon: "📞" },
];

export { services, technologies, experiences, workExperiences, achievements, certifications, projects };
