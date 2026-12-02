import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import {
  Mail,
  Code2,
  Palette,
  Monitor,
  ArrowUpRight,
  User,
  GraduationCap,
} from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const EMAIL = "emailkamu@gmail.com"; // ganti dengan email aslimu

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "MySQL",
];

const projects = [
  {
    title: "Website Portfolio",
    desc: "Website portofolio pribadi untuk memperkenalkan diri, menampilkan kemampuan, dan hasil karya.",
    tech: ["Next.js", "Tailwind CSS", "React"],
    icon: Code2,
    link: "https://github.com/2406089-SuryaKresna/Praktikum_Web_2026", // ganti dengan link aslimu
  },
  {
    title: "Sistem Informasi Akademik",
    desc: "Website untuk mengelola informasi mahasiswa, jadwal kuliah, dan data akademik.",
    tech: ["HTML", "CSS", "JavaScript"],
    icon: GraduationCap,
    link: "https://github.com/2406089-SuryaKresna/Praktikum_Web_2026",
  },
  {
    title: "Website Katalog Produk",
    desc: "Website katalog produk dengan tampilan modern dan responsif untuk menampilkan berbagai produk.",
    tech: ["React", "Tailwind CSS", "JavaScript"],
    icon: Monitor,
    link: "https://github.com/2406089-SuryaKresna/Praktikum_Web_2026",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 relative overflow-hidden selection:bg-blue-500/30">

      {/* Spotlight Background */}
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20 pointer-events-none"
        fill="#38bdf8"
      />

      {/* Navbar */}
      <header className="relative z-20 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="font-bold text-xl">
            MyPortfolio<span className="text-sky-400">.</span>
          </h1>

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            <a href="#home" className="hover:text-sky-400">Home</a>
            <a href="#about" className="hover:text-sky-400">About</a>
            <a href="#skills" className="hover:text-sky-400">Skills</a>
            <a href="#projects" className="hover:text-sky-400">Projects</a>
            <a href="#contact" className="hover:text-sky-400">Contact</a>
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-md bg-sky-500 hover:bg-sky-600 text-slate-950 px-3 py-1.5 text-sm font-medium transition-colors"
          >
            Contact Me
          </a>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6">

        {/* Hero Section */}
        <section
          id="home"
          className="min-h-[550px] flex flex-col justify-center items-center text-center space-y-6 py-20"
        >
          <Badge variant="outline" className="border-sky-500 text-sky-400 px-4 py-2">
            WELCOME TO MY PORTFOLIO
          </Badge>

          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Halo, Saya{" "}
            <span className="text-sky-400">Surya Kresna</span>
          </h2>

          <h3 className="text-2xl md:text-3xl font-semibold text-slate-300">
            Web Developer
          </h3>

          <p className="max-w-2xl text-slate-400 text-base md:text-lg leading-relaxed">
            Saya adalah seorang mahasiswa yang memiliki ketertarikan
            dalam bidang teknologi, desain, dan pengembangan website.
            Saya senang mempelajari hal baru serta mengembangkan
            kemampuan dalam dunia pemrograman.
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-3">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-md bg-sky-500 hover:bg-sky-600 text-slate-950 font-semibold px-5 py-2.5 text-sm transition-colors"
            >
              Lihat Proyek Saya
              <ArrowUpRight className="ml-2 w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-md border border-slate-700 hover:bg-slate-800 px-5 py-2.5 text-sm font-medium transition-colors"
            >
              Hubungi Saya
            </a>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 space-y-8">
          <div className="text-center space-y-3">
            <p className="text-sky-400 font-semibold">INTRODUCTION</p>
            <h2 className="text-3xl font-bold">Tentang Saya</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center">
              <div className="w-64 h-64 rounded-2xl border border-sky-500/30 bg-slate-900 flex items-center justify-center">
                <User className="w-32 h-32 text-sky-400" />
              </div>
            </div>

            <div className="space-y-5">
              <h3 className="text-2xl font-bold">
                Mengenal Saya Lebih Dekat
              </h3>

              <p className="text-slate-400 leading-relaxed">
                Halo! Nama saya Surya Kresna. Saya merupakan mahasiswa
                yang sedang mempelajari dunia teknologi informasi,
                khususnya dalam bidang pengembangan website.
                Saya memiliki semangat untuk terus belajar,
                mengembangkan keterampilan, dan mencoba berbagai
                hal baru dalam dunia pemrograman.
              </p>

              <div className="flex items-center gap-3 text-slate-300">
                <GraduationCap className="text-sky-400" />
                <span>Mahasiswa</span>
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <Code2 className="text-sky-400" />
                <span>Web Development</span>
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <Palette className="text-sky-400" />
                <span>UI/UX Design</span>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-20 space-y-8">
          <div className="text-center space-y-3">
            <p className="text-sky-400 font-semibold">MY ABILITIES</p>
            <h2 className="text-3xl font-bold">Keahlian Saya</h2>
            <p className="text-slate-400">
              Beberapa teknologi yang saya pelajari dan gunakan.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {skills.map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className="border-sky-500/40 bg-slate-900 px-5 py-3 text-sm text-slate-200 hover:bg-sky-500/10"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 space-y-8">
          <div className="text-center space-y-3">
            <p className="text-sky-400 font-semibold">MY WORK</p>
            <h2 className="text-3xl font-bold">Proyek Saya</h2>
            <p className="text-slate-400">
              Berikut beberapa contoh proyek yang saya kerjakan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((item, idx) => {
              const IconComponent = item.icon;

              return (
                <AnimatedCard key={item.title} delay={idx * 0.1}>
                  <Card className="h-full bg-slate-900/70 border-slate-800 text-slate-100 hover:border-sky-500/50 transition-colors">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-3">
                        <IconComponent className="w-6 h-6 text-sky-400" />
                      </div>

                      <CardTitle>{item.title}</CardTitle>

                      <CardDescription className="text-slate-400 leading-relaxed">
                        {item.desc}
                      </CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {item.tech.map((tech) => (
                          <Badge
                            key={tech}
                            variant="outline"
                            className="border-slate-700 text-slate-300"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>

                    <CardFooter>
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="relative z-10 w-full flex items-center justify-between rounded-md px-4 py-2 text-sm font-medium text-sky-400 hover:bg-slate-800 transition-colors"
                      >
                        Detail Proyek
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </CardFooter>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20">
          <div className="max-w-3xl mx-auto text-center bg-slate-900/70 border border-slate-800 rounded-2xl p-10 space-y-6">
            <p className="text-sky-400 font-semibold">GET IN TOUCH</p>

            <h2 className="text-3xl font-bold">
              Hubungi Saya
            </h2>

            <p className="text-slate-400 leading-relaxed">
              Terima kasih telah mengunjungi website portofolio saya.
              Jangan ragu untuk menghubungi saya jika ingin berdiskusi,
              bekerja sama, atau sekadar berkenalan.
            </p>

            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=Halo%20dari%20Portfolio`}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 inline-flex items-center justify-center rounded-md bg-sky-500 hover:bg-sky-600 text-slate-950 px-5 py-2.5 text-sm font-medium transition-colors"
            >
              <Mail className="w-4 h-4 mr-2" />
              Kirim Email
            </a>

            <div className="flex justify-center gap-6 pt-4">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-sky-400"
              >
                <FaGithub size={24} />
              </a>

              <a
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-sky-400"
              >
                <FaInstagram size={24} />
              </a>

              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="text-slate-400 hover:text-sky-400"
              >
                <FaLinkedin size={24} />
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800 py-6 text-center">
        <p className="text-sm text-slate-500">
          © 2026 MyPortfolio. Dibuat menggunakan Next.js dan Tailwind CSS.
        </p>
      </footer>

    </div>
  );
}