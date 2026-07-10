export type Project = {
  name: string;
  category: string;
  title: string;
  description: string;
  mark: string;
  tags: string[];
  stats: { label: string; value: string }[];
  features: string[];
  filterCategory: Exclude<ProjectFilter, "All">;
};

export type ProjectFilter = "All" | "Web" | "Mobile" | "AI";

export const projectFilters: ProjectFilter[] = ["All", "Web", "Mobile", "AI"];

export const projects: Project[] = [
  {
    name: "Palenque Mart",
    category: "Multi-Role Mobile Marketplace + Realtime Delivery",
    title: "Bringing the local wet-market experience into one connected mobile marketplace.",
    description:
      "An end-to-end commerce application connecting customers, local sellers, delivery partners, and administrators. It combines multi-seller checkout, pre-orders, bargaining, livestream selling, application verification, and realtime delivery coordination.",
    mark: "PM",
    tags: ["Expo", "React Native", "Express", "MySQL", "WebSockets", "Supabase Storage"],
    stats: [
      { label: "Platform", value: "Mobile + API" },
      { label: "User roles", value: "4 connected roles" },
      { label: "Realtime", value: "Chat, alerts & tracking" },
    ],
    features: [
      "Multi-seller cart, checkout, vouchers, pre-orders, and order workflows",
      "In-chat bargaining, reviews, notifications, and seller livestreams",
      "Delivery assignment and live map tracking powered by WebSockets",
    ],
    filterCategory: "Mobile",
  },
  {
    name: "Classroom Booking System",
    category: "Classroom Scheduling + Room Occupancy System",
    title: "Making room reservations, recurring schedules, and occupancy easier to coordinate.",
    description:
      "A full-stack platform where professors book rooms, manage class schedules, and follow live occupancy updates while administrators review searchable, exportable occupancy history.",
    mark: "CB",
    tags: ["React", "Vite", "Express", "MySQL", "WebSockets", "jsPDF"],
    stats: [
      { label: "Platform", value: "Full-stack web" },
      { label: "Scheduling", value: "Bookings + recurrence" },
      { label: "Reporting", value: "PDF occupancy logs" },
    ],
    features: [
      "Room bookings, future reservations, and conflict handling",
      "Recurring class schedules generated through a daily cron workflow",
      "Realtime room refreshes, account recovery, profiles, and admin reports",
    ],
    filterCategory: "Web",
  },
  {
    name: "ABE Review Application",
    category: "Review Center Platform + Question Bank",
    title: "A protected workspace for managing reviewees and structured learning content.",
    description:
      "A role-based review center application with invite-only reviewee access and an admin question bank for organizing subject areas, question sets, difficulty levels, questions, and answer choices.",
    mark: "AR",
    tags: ["Next.js", "React", "TypeScript", "Supabase", "Server Actions", "RLS"],
    stats: [
      { label: "Platform", value: "Next.js + Supabase" },
      { label: "Access", value: "Admin + reviewee" },
      { label: "Content", value: "Structured question bank" },
    ],
    features: [
      "Role-aware authentication, invite signup, and protected route layouts",
      "Question sets organized by subject, game type, and difficulty",
      "Admin workflows secured through server actions and Row Level Security",
    ],
    filterCategory: "Web",
  },
  {
    name: "School Attendance Tracking System",
    category: "PHP Attendance + Student Records System",
    title: "Centralizing faculty-owned student records, attendance, and subject schedules.",
    description:
      "A vanilla PHP and MySQL dashboard for faculty users to maintain student records, update attendance statuses, assign subject schedules, and securely manage their profiles.",
    mark: "SA",
    tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Prepared Statements"],
    stats: [
      { label: "Stack", value: "Vanilla PHP + MySQL" },
      { label: "Scope", value: "Records + attendance" },
      { label: "Security", value: "Sessions + hashing" },
    ],
    features: [
      "Session-protected faculty registration, login, and profile management",
      "Student CRUD with Present, Absent, and Late status updates",
      "Normalized subject schedules with asynchronous attendance controls",
    ],
    filterCategory: "Web",
  },
];
