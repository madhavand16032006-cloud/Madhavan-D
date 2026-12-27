import { reels } from "@/data/reels";
import { Terminal } from "./Extras";
import Contact from "./Contact";
import JobMatch from "./JobMatch";
import ResumeActions from "./Resume";

const about: Record<string, string> = {
  "My portfolio": "My personal site with skills, education and resume.",
  "Omtecho Studio": "Service and product studio offering websites, web apps and digital solutions.",
  "Luxury Hotel": "Hotel and suites website with rooms, gallery and WhatsApp enquiries.",
  "Easy Nailing Tool": "Store with direct ordering, cash on delivery, Razorpay checkout and order tracking.",
  "AquaPure Commerce": "Water purifier commerce platform with a web admin panel and a companion Android app.",
  EchoScore: "Student platform with resource sharing, GPA/CGPA calculator, question papers and doubt chat.",
  "Sivakasi Fireworks": "Fireworks storefront with gift boxes and WhatsApp ordering.",
};
const skills = [
  ["Frontend", "HTML5, CSS3, JavaScript, React.js, responsive design, basic UI/UX"],
  ["Backend and database", "Node.js, Express.js, REST APIs, MongoDB"],
  ["Tools", "Git, GitHub, Vercel, Android APK packaging, chatbot development"],
];
const card = "rounded-2xl border border-white/40 bg-white/90 p-5 text-[#1b2045] shadow-xl shadow-indigo-950/10";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return <section id={id} className="scroll-mt-20 py-10"><h2 className="mb-5 font-serif text-4xl md:text-5xl">{title}</h2>{children}</section>;
}

export default function Details() {
  return (
    <div className="relative z-30 mx-auto max-w-5xl px-5 pb-24 pt-10">
      <Section id="about" title="About me">
        <p className={`${card} max-w-3xl leading-relaxed`}>I’m a software developer and MERN stack developer in my final year of B.Tech Information Technology. I build responsive, interactive web experiences. Through two internships at NoviTech, I worked on frontend interfaces, backend APIs and MongoDB integration. I’m open to internships, freelance projects and collaboration.</p>
      </Section>
      <Section id="skills" title="Skills">
        <div className="grid gap-4 md:grid-cols-3">{skills.map(([t, s]) => <div key={t} className={card}><h3 className="font-semibold">{t}</h3><p className="mt-2 text-sm leading-relaxed">{s}</p></div>)}</div>
      </Section>
      <Section id="projects" title="Projects">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{reels.map(r => <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className={`${card} border-t-4 transition-transform hover:-translate-y-1`} style={{ borderTopColor: r.accent }}>{/* eslint-disable-next-line @next/next/no-img-element */}
{r.image && <img src={r.image} alt="" className="mb-3 h-44 w-full rounded-xl object-cover object-top" />}<h3 className="font-serif text-2xl">{r.title}</h3><p className="mt-2 text-sm leading-relaxed">{about[r.title]}</p><span className="mt-3 block text-xs font-medium underline">Open website</span></a>)}</div>
      </Section>
      <Section id="education" title="Education">
        <ol className="space-y-4 border-l-2 border-current/30 pl-5">
          {[["2023 to 2027 (expected)", "B.Tech, Information Technology", "Adhiparasakthi Engineering College, Melmaruvathur (Anna University)"], ["2023", "Higher Secondary (12th)", ""], ["2021", "SSLC (10th)", ""]].map(([year, name, place]) => (
            <li key={name} className={card}><p className="text-xs opacity-60">{year}</p><h3 className="font-serif text-2xl">{name}</h3>{place && <p className="text-sm">{place}</p>}</li>
          ))}
        </ol>
      </Section>
      <Section id="experience" title="Experience">
        <div className={card}><h3 className="font-semibold">Internships at NoviTech R&D</h3><p className="mt-2 text-sm">Full stack development intern, June to July 2026.</p><p className="mt-1 text-sm">MERN stack intern, February to May 2026.</p></div>
      </Section>
      <Section id="terminal" title="Ask my terminal"><Terminal /></Section>
      <Section id="match" title="Check my fit"><JobMatch /></Section>
      <Section id="resume" title="Resume">
        <div className={`${card} space-y-3 text-sm leading-relaxed`}>
          <p>Fresher MERN stack developer building responsive web applications and REST APIs. Interested in AI-powered development and eager to contribute to client projects and SaaS products.</p>
          <p><b>Certifications:</b> 30 Days MasterClass in Full Stack Development, NoviTech R&D (January to February 2026). Value-Added Program on Chatbot Development.</p>
          <p><b>Achievement:</b> 3rd place, AI Awareness Week Hackathon 2025, team Deep Thinkers.</p>
          <p><b>Languages:</b> Tamil and English</p>
          <div className="flex flex-wrap gap-3 pt-1">
            <ResumeActions />
          </div>
        </div>
      </Section>
      <Contact />
      <footer className="border-t border-current/20 pt-6 text-center text-sm">© 2026 Developed by Madhavan D</footer>
    </div>
  );
}
