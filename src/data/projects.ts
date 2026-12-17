import type { Project } from "@/types";
import uiMobileHome from "@/assets/HOME.png";
import uiMobile1 from "@/assets/1.png";
import uiMobile2 from "@/assets/2.png";
import uiMobile3 from "@/assets/3.png";
import uiMobile4 from "@/assets/4.png";
import uiMobile5 from "@/assets/5.png";
import uiMobile6 from "@/assets/6.png";

export const projects: Project[] = [
  {
    id: "1",
    title: "Agenin Project (Web App)",
    subtitle: "Multi-Level Marketing & Commission Management System",
    description:
      "A comprehensive full-stack MLM platform with user registration via referral codes, automated commission calculations, wallet management, and hierarchical tiered sales structure (tree structure) for tracking downlines and parent users.",
    liveUrl: "",
    githubUrl: "https://github.com/yand06?tab=repositories",
    heroImage: uiMobileHome,
    category: "Web App",
    techStack: ["React", "Spring Boot", "PostgreSQL", "Apache Kafka"],
    overview:
      "Agenin is a Multi-Level Marketing (MLM) system for managing user registration, referral tracking, commission calculations, and wallet transactions. Users invite downlines through referral codes and earn commissions from their transactions. Built with Java Spring Boot microservices and React, the system handles secure authentication with phone number validation, percentage- or fixed-amount commission rules, wallet balance management, transaction history, and admin controls — with audit logs for all user actions.",
    technologies: [
      "Vite",
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "Microservice",
      "PostgreSQL",
      "Tailwind CSS",
      "Apache Kafka",
      "Docker",
      "REST API",
    ],
    features: [
      "User registration with phone number validation and optional referral code",
      "Secure authentication and session management with password hashing",
      "Automated commission calculation (percentage and fixed-amount models)",
      "Wallet and commission balance tracking with transaction history",
      "Hierarchical tiered sales structure for parent-downline relationships",
      "Admin dashboard for configuring commission settings and managing users",
      "Mock payment API integration for commission processing",
      "Transaction status management (Pending, Completed, Failed)",
    ],
    screenshots: [
      uiMobile1,
      uiMobile2,
      uiMobile3,
      uiMobile4,
      uiMobile5,
      uiMobile6,
    ],
    reflection:
      "Building Agenin deepened my understanding of distributed systems and event-driven architecture. The main challenge was the hierarchical tree structure behind multi-level commission propagation. Integrating Apache Kafka for asynchronous commission processing kept the system responsive, and Docker containerization plus Spring Boot microservices gave me hands-on experience with production-ready architecture.",
  },
  {
    id: "2",
    title: "Cash Flow Management System (Desktop App)",
    subtitle: "Personal Finance Desktop Tracker",
    description:
      "A desktop-based personal finance management application for Windows, built using Java (Swing) with Apache NetBeans and MySQL. Features comprehensive budgeting, transaction tracking, and data visualization in a professional, modern UI.",
    liveUrl: "",
    githubUrl: "https://github.com/yand06/Tracker-Cash-Flow-Desktop-App",
    heroImage:
      "https://raw.githubusercontent.com/yand06/Tracker-Cash-Flow-Desktop-App/refs/heads/main/UI/DASHBOARD.png",
    category: "Desktop App",
    techStack: ["Java Swing", "MySQL", "JDBC"],
    overview:
      "Cash Flow Management System is a desktop application built with Java Swing and MySQL. It provides a dashboard to track income, manage budgets per category, and maintain transaction history, with multi-category income and expense management and live reporting of remaining budgets.",
    technologies: ["Java Swing", "Apache NetBeans", "MySQL", "JDBC"],
    features: [
      "Modern desktop UI built with Java Swing",
      "Sticky sidebar navigation (Dashboard, Income, Budgeting, Transaction)",
      "Dashboard summary: total income, expense, and breakdown by category",
      "Income management across multiple categories",
      "Budgeting module with per-category input and live summary",
      "Transaction CRUD with live remaining budget calculation",
      "Monthly chart visualization for income, expense, and budgeting",
      "Export transaction data to Excel",
    ],
    screenshots: [
      "https://raw.githubusercontent.com/yand06/Tracker-Cash-Flow-Desktop-App/refs/heads/main/UI/DASHBOARD.png",
      "https://raw.githubusercontent.com/yand06/Tracker-Cash-Flow-Desktop-App/refs/heads/main/UI/INCOME-PAGE.png",
      "https://raw.githubusercontent.com/yand06/Tracker-Cash-Flow-Desktop-App/refs/heads/main/UI/BUDGETING-PAGE.png",
      "https://raw.githubusercontent.com/yand06/Tracker-Cash-Flow-Desktop-App/refs/heads/main/UI/TRANSACTION-PAGE.png",
    ],
    reflection:
      "Building this project strengthened my desktop application skills with Java Swing and MySQL. Synchronizing UI state with persistent data and implementing live financial calculations taught me practical lessons in software architecture and OOP design.",
  },
  {
    id: "3",
    title: "Resi Tracker Sheet (Desktop App)",
    subtitle: "Shipment Tracking & Logistics Management",
    description:
      "A desktop application for real-time tracking and management of shipment receipts and logistics processes, built using Java Swing, Apache NetBeans, and MySQL. Features category-based tracking, status filtering, reporting, and admin management.",
    liveUrl: "",
    githubUrl: "https://github.com/yand06/Resi-Tracker-Sheet-Desktop-App",
    heroImage:
      "https://raw.githubusercontent.com/yand06/Resi-Tracker-Sheet-Desktop-App/refs/heads/main/UI/DASHBOARD.png",
    category: "Desktop App",
    techStack: ["Java Swing", "MySQL", "JasperReports"],
    overview:
      "Resi Tracker Sheet is a logistics management desktop application built with Java Swing and MySQL. It tracks shipment receipts and manages logistics processes in real time across packing, pickup, return, cancel, reporting, and admin modules, with summary dashboards and advanced filtering.",
    technologies: [
      "Java Swing",
      "Apache NetBeans IDE",
      "MySQL",
      "JDBC",
      "JasperReports",
      "SAW Algorithm",
    ],
    features: [
      "Sidebar navigation (Dashboard, Packing, Pick Up, Retur, Cancel, Laporan, Admin)",
      "Dashboard summary with statistics for each logistics process",
      "Packing and Pick Up modules for recording receipts and pickup details",
      "Retur and Cancel modules for exception tracking",
      "Admin user management (add/edit/delete)",
      "Advanced filtering by process, destination, scanned by, and date",
      "Report module with table, print, and export to Excel",
      "Paginated tables and search across all modules",
    ],
    screenshots: [
      "https://raw.githubusercontent.com/yand06/Resi-Tracker-Sheet-Desktop-App/refs/heads/main/UI/DASHBOARD.png",
      "https://raw.githubusercontent.com/yand06/Resi-Tracker-Sheet-Desktop-App/refs/heads/main/UI/PACKING-PAGE.png",
      "https://raw.githubusercontent.com/yand06/Resi-Tracker-Sheet-Desktop-App/refs/heads/main/UI/PICKUP-PAGE.png",
      "https://raw.githubusercontent.com/yand06/Resi-Tracker-Sheet-Desktop-App/refs/heads/main/UI/RETUR-PAGE.png",
      "https://raw.githubusercontent.com/yand06/Resi-Tracker-Sheet-Desktop-App/refs/heads/main/UI/CANCEL-PAGE.png",
      "https://raw.githubusercontent.com/yand06/Resi-Tracker-Sheet-Desktop-App/refs/heads/main/UI/REPORT-PAGE.png",
      "https://raw.githubusercontent.com/yand06/Resi-Tracker-Sheet-Desktop-App/refs/heads/main/UI/ADMIN-PAGE.png",
    ],
    reflection:
      "Developing the Resi Tracker Sheet sharpened my desktop UI and database skills with JDBC. Robust CRUD operations, efficient table filtering, and live process monitoring across logistics workflows gave me deep experience in desktop information systems.",
  },
  {
    id: "4",
    title: "Employee Selection Decision Support System (Desktop App)",
    subtitle: "SAW Method Implementation with Java Swing",
    description:
      "A desktop-based Decision Support System for selecting the best employees using Simple Additive Weighting (SAW) method. Built with Java Swing, Apache NetBeans IDE, and MySQL database via JDBC. Features employee data management, criteria management, alternative assessment, normalization, ranking calculation, and comprehensive reporting with print functionality.",
    liveUrl: "",
    githubUrl: "https://github.com/yand06/SPK-Karyawan-Terbaik-Desktop-App",
    heroImage:
      "https://raw.githubusercontent.com/yand06/SPK-Karyawan-Terbaik-Desktop-App/refs/heads/main/UI/MENU-UTAMA.png",
    category: "Desktop App",
    techStack: ["Java Swing", "MySQL", "SAW Algorithm"],
    overview:
      "A desktop Decision Support System that implements the Simple Additive Weighting (SAW) method to objectively evaluate and rank employees against multiple weighted criteria. Built with Java Swing and MySQL, it covers employee data management, benefit/cost criteria configuration, alternative scoring, normalization, ranking, and professional report generation for Padang Golf Cilangkap.",
    technologies: [
      "Java Swing",
      "Apache NetBeans IDE",
      "MySQL",
      "JDBC",
      "JasperReports",
      "SAW Algorithm",
    ],
    features: [
      "Login authentication with username and password validation",
      "Employee data management (CRUD and search)",
      "Criteria management with weight and benefit/cost type",
      "Six criteria: attendance, discipline, performance, overtime, violations, customer satisfaction",
      "Alternative assessment module for entering employee scores per criterion",
      "Automated SAW normalization (Benefit: Xij/Max, Cost: Min/Xij)",
      "Real-time ranking calculation from weighted normalized values",
      "Reports with print to PDF using JasperReports",
    ],
    screenshots: [
      "https://raw.githubusercontent.com/yand06/SPK-Karyawan-Terbaik-Desktop-App/refs/heads/main/UI/LOGIN.png",
      "https://raw.githubusercontent.com/yand06/SPK-Karyawan-Terbaik-Desktop-App/refs/heads/main/UI/MENU-UTAMA.png",
      "https://raw.githubusercontent.com/yand06/SPK-Karyawan-Terbaik-Desktop-App/refs/heads/main/UI/DATA-KARYAWAN.png",
      "https://raw.githubusercontent.com/yand06/SPK-Karyawan-Terbaik-Desktop-App/refs/heads/main/UI/DATA-KRITERIA.png",
      "https://raw.githubusercontent.com/yand06/SPK-Karyawan-Terbaik-Desktop-App/refs/heads/main/UI/PENILAIAN-ALTERNATIF.png",
      "https://raw.githubusercontent.com/yand06/SPK-Karyawan-Terbaik-Desktop-App/refs/heads/main/UI/PERHITUNGAN-PERINGKAT.png",
      "https://raw.githubusercontent.com/yand06/SPK-Karyawan-Terbaik-Desktop-App/refs/heads/main/UI/LAPORAN.png",
      "https://raw.githubusercontent.com/yand06/SPK-Karyawan-Terbaik-Desktop-App/refs/heads/main/UI/TAMPILAN-LAPORAN.png",
    ],
    reflection:
      "Developing this Decision Support System deepened my understanding of multi-criteria decision-making with the SAW method. Implementing normalization formulas, weighted calculations, and ranking while keeping data integrity across multiple tables taught me a lot about clean architecture and presenting complex calculations transparently in an enterprise desktop UI.",
  },
  {
    id: "5",
    title: "Inventory Management & Apriori Analysis System (Desktop App)",
    subtitle: "Stock Control with Market Basket Analysis",
    description:
      "A comprehensive desktop inventory management system with integrated Apriori algorithm for analyzing product demand patterns and generating stock recommendations. Built with Java Swing, MySQL, JDBC, and JasperReports for professional reporting at PT Garasi Creasindo Indonesia.",
    liveUrl: "",
    githubUrl:
      "https://github.com/yand06/Persediaan-Barang-Apriori-Desktop-App",
    heroImage:
      "https://raw.githubusercontent.com/yand06/Persediaan-Barang-Apriori-Desktop-App/refs/heads/main/UI/DASHBOARD.png",
    category: "Desktop App",
    techStack: ["Java Swing", "MySQL", "Apriori Algorithm", "JasperReports"],
    overview:
      "An inventory management desktop application built for PT Garasi Creasindo Indonesia with Java Swing and MySQL. It combines stock tracking and automated demand requests with an Apriori algorithm implementation for market basket analysis, identifying frequently purchased item combinations (2-itemset and 3-itemset) from configurable support and confidence thresholds. PDF reports are generated with JasperReports, and the code follows an MVC pattern with separate DAO layers.",
    technologies: [
      "Java Swing",
      "Apache NetBeans IDE",
      "MySQL",
      "JDBC",
      "JasperReports",
      "Apriori Algorithm",
    ],
    features: [
      "Login authentication with role-based access control",
      "Dashboard statistics: total products (41 items) and demand requests (339 transactions)",
      "Product inventory management (Data Barang) with CRUD and status tracking",
      "Product demand requests (Permintaan Barang) with auto-generated request numbers",
      "Advanced search and filtering across all data tables",
      "Apriori analysis with configurable minimum support and confidence",
      "Frequent itemset analysis (1-itemset, 2-itemset, 3-itemset)",
      "Association rules showing product relationships",
      "Product and demand reports with print to PDF via JasperReports",
    ],
    screenshots: [
      "https://raw.githubusercontent.com/yand06/Persediaan-Barang-Apriori-Desktop-App/refs/heads/main/UI/LOGIN.png",
      "https://raw.githubusercontent.com/yand06/Persediaan-Barang-Apriori-Desktop-App/refs/heads/main/UI/DASHBOARD.png",
      "https://raw.githubusercontent.com/yand06/Persediaan-Barang-Apriori-Desktop-App/refs/heads/main/UI/DATA-BARANG.png",
      "https://raw.githubusercontent.com/yand06/Persediaan-Barang-Apriori-Desktop-App/refs/heads/main/UI/PERMINTAAN-BARANG.png",
      "https://raw.githubusercontent.com/yand06/Persediaan-Barang-Apriori-Desktop-App/refs/heads/main/UI/ANALISA-APRIORI.png",
      "https://raw.githubusercontent.com/yand06/Persediaan-Barang-Apriori-Desktop-App/refs/heads/main/UI/LAPORAN.png",
      "https://raw.githubusercontent.com/yand06/Persediaan-Barang-Apriori-Desktop-App/refs/heads/main/UI/TAMPILAN-LAPORAN-1.png",
      "https://raw.githubusercontent.com/yand06/Persediaan-Barang-Apriori-Desktop-App/refs/heads/main/UI/TAMPILAN-LAPORAN-2.png",
    ],
    reflection:
      "Developing this inventory system with Apriori integration taught me frequent pattern mining and association rule learning, and how to optimize nested loop performance for large transaction datasets. Presenting complex support/confidence metrics in a user-friendly desktop interface deepened my UI/UX design skills, and working with real data from PT Garasi Creasindo Indonesia gave me practical enterprise experience.",
  },
];
