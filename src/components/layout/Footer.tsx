const LINKS = [
  { href: "https://github.com/NizamChy", label: "GitHub" },
  { href: "https://facebook.com/nizam.chowdhury.cs", label: "Facebook" },
  { href: "https://youtube.com/@nizamchowdhury", label: "YouTube" },
];

export const Footer = () => (
  <footer className="mt-10 border-t">
    <div className="mx-auto flex max-w-screen-xl flex-col gap-3 px-4 py-6 text-sm sm:flex-row sm:justify-between">
      <p>&copy; {new Date().getFullYear()} Nizam Chowdhury</p>
      <ul className="flex gap-5">
        {LINKS.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline-offset-4 hover:underline"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);
