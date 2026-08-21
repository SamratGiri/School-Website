import Link from "next/link";

const dashboardCards = [
  {
    label: "Pages",
    description: "Edit the main website pages.",
    href: "/admin/pages",
  },
  {
    label: "News",
    description: "Add, edit, and delete news items.",
    href: "/admin/news",
  },
  {
    label: "Events",
    description: "Add, edit, and delete school events.",
    href: "/admin/events",
  },
  {
    label: "Staff",
    description: "Manage the staff directory.",
    href: "/admin/staff",
  },
  {
    label: "Documents",
    description: "Upload forms, policies, and brochures.",
    href: "/admin/documents",
  },
  {
    label: "Enquiries",
    description: "Read and reply to contact form messages.",
    href: "/admin/enquiries",
  },
  {
    label: "Gallery",
    description: "Upload and manage gallery photos.",
    href: "/admin/gallery",
  },
  {
    label: "Programs",
    description: "Manage academic programs.",
    href: "/admin/programs",
  },
  {
    label: "Facilities",
    description: "Manage campus facilities and photos.",
    href: "/admin/facilities",
  },
  {
    label: "Settings",
    description: "Update school info and social links.",
    href: "/admin/settings",
  },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-headline-section font-bold text-navy">Dashboard</h1>
      <p className="mt-2 text-body-md text-ink-muted">Manage the website content.</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dashboardCards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="block rounded-xl border border-hairline bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-navy hover:shadow-large"
          >
            <h2 className="text-headline-section font-bold text-navy">{card.label}</h2>
            <p className="mt-2 text-body-md text-ink-muted">{card.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}