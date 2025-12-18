
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { CORE_ALGORITHMS } from '@/lib/core-algorithms';

const menuItems = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/casestudies", label: "Case Studies" },
  { href: "/grandchallenges", label: "Grand Challenges" },
  { href: "/whitepaper", label: "White Paper" },
  { href: "/about", label: "About" },
  { href: "/partnership", label: "Partnership" },
  { href: "/speaking", label: "Speaking" },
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
        <ul style={{ listStyle: 'none', padding: 0 }}>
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
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {CORE_ALGORITHMS.map((item) => (
            <li key={item.href} style={{ fontWeight: pathname === item.href ? 'bold' : 'normal', listStyle: 'none', marginBottom: '0.5rem' }}>
              <Link href={item.href}>
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
