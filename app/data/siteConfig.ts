// Vercel exposes the production domain at build time; falls back to localhost in dev.
// Set NEXT_PUBLIC_SITE_URL in Vercel if a custom domain is added later.
const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000")

export const siteConfig = {
    url: siteUrl,
    name: "Annol",
    role: "Aspiring Web Developer",
    location: "Zamboanga City, PH",
    bio: "I like exploring design and technology while building products that solve everyday problems.",
    openForWork: true,
    socials: [
        { label: "Github", url: "https://github.com/annoll", iconName: "github" },
        { label: "Linkedin", url: "https://www.linkedin.com/in/nur-manggona-b0a37b297", iconName: "linkedin" },
        { label: "Email", url: "mailto:annolmanggona12@gmail.com", iconName: "email" }
    ]
}