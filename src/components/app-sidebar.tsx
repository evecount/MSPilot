
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const menuItems = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/whitepaper", label: "White Paper" },
  { href: "/about", label: "About" },
  { href: "/partnership", label: "Partnership" },
  { href: "/speaking", label: "Speaking" },
]

const tools = [
    { href: "/dimensionalanalysis", label: "Dimensional Analysis" },
    { href: "/contextualunderstanding", label: "Contextual Understanding" },
    { href: "/comparativeanalysis", label: "Comparative Analysis" },
    { href: "/paradoxicalinquiry", label: "Paradoxical Inquiry" },
    { href: "/creativesynthesis", label: "Creative Synthesis" },
    { href: "/adaptiveanticipation", label: "Adaptive Anticipation" },
    { href: "/emergentinquiry", label: "Emergent Inquiry" },
]

const contactEmail = "gwen@evecount.com";
const emailSubject = "MS Pilot Inquiry";
const emailBody = `Hello,

I'm reaching out regarding MS Pilot for one of the following reasons:

- [ ] Partnership Opportunity
- [ ] Research Collaboration
- [ ] Investment Inquiry
- [ ] Speaking Engagement
- [ ] Technical Question
- [ ] General Feedback

[Please provide more details here]

Best regards,
`;

const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <aside>
      <div>
        <h2>MS Pilot</h2>
        <p><strong>Algorithm Design Engine</strong></p>
      </div>
      <nav>
        <ul>
          {menuItems.map((item) => (
            <li key={item.href} style={{ fontWeight: pathname === item.href ? 'bold' : 'normal', listStyle: 'none', marginBottom: '0.5rem' }}>
              <Link href={item.href}>
                {item.label}
              </Link>
            </li>
          ))}
           <li style={{ listStyle: 'none', marginBottom: '0.5rem' }}>
              <a href={mailtoHref}>
                Contact Team
              </a>
            </li>
        </ul>
        <hr />
        <p><strong>Tools</strong></p>
        <ul>
          {tools.map((item) => (
            <li key={item.href} style={{ fontWeight: pathname === item.href ? 'bold' : 'normal', listStyle: 'none', marginBottom: '0.5rem' }}>
              <Link href={item.href}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
