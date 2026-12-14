import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import assets from "@/assets";
import { IoMdDownload } from "react-icons/io";

import { FaGithub, FaLinkedin, FaMobile } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";

import type { IconType } from "react-icons";

interface JourneyCVOverlayProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  icon?: IconType;
}

const skills = {
  Frontend: [
    "React",
    "Next.js",
    "Angular",
    "TypeScript",
    "JavaScript",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Three.js",
  ],

  Backend: ["Node.js", "Django", "C#", "Python", "Ruby", "REST API"],

  Databases: ["MySQL", "NoSQL"],

  Design: ["Figma", "Photoshop", "Illustrator", "Digital Art"],

  DevOps: [
    "Docker",
    "Kubernetes",
    "Git",
    "Github",
    "Gitlab",
    "Netlify",
    "Vercel",
  ],

  Architecture: ["Design Pattern", "MVC", "Monolith", "API REST", "Serv/Func"],
};

const experience = [
  {
    id: "wwf",
    image: assets.wwf,
    color: "#ffffff",
    date: "2026",
    current: true,
  },
  {
    id: "revampIt",
    image: assets.revampIt,
    color: "#ffffff",
    date: "2026",
    current: true,
  },
  {
    id: "caritas",
    image: assets.lernstuben,
    color: "#ffffff",
    date: "2026",
    current: true,
  },
  {
    id: "squib",
    image: assets.experience_1,
    color: "#ccccff",
    date: "2022 — 2025",
  },
  { id: "qiibee", image: assets.experience_2, color: "#fde6fb", date: "2021" },
  { id: "mundus", image: assets.experience_3, color: "#d3e5d1", date: "2018" },
  {
    id: "alba",
    image: assets.experience_4,
    color: "#fff2f5",
    date: "2014 — 2016",
  },
  {
    id: "unesco",
    image: assets.experience_5,
    color: "#f8e6ce",
    date: "2009 — 2010",
  },
];

const education = [
  { id: "brainnest", image: assets.education_1 },
  { id: "wagon", image: assets.education_2 },
  { id: "constructor", image: assets.education_3 },
  { id: "freeCodeCamp", image: assets.education_4 },
  { id: "udemy", image: assets.education_5 },
  { id: "havana", image: assets.education_6 },
];

const recommendations = [
  {
    id: "marco",
    name: "Marco Eichenberger",
    image: assets.testimonial_1,
    country: "switzerland",
  },
  {
    id: "pichler",
    name: "Pascal Pichler",
    image: assets.testimonial_2,
    country: "switzerland",
  },
  {
    id: "michel",
    name: "Michel Pedroso",
    image: assets.testimonial_3,
    country: "canada",
  },
  {
    id: "maya",
    name: "Maya Worth",
    image: assets.testimonial_4,
    country: "canada",
  },
  {
    id: "sonder",
    name: "Pascal Sonder",
    image: assets.testimonial_5,
    country: "switzerland",
  },
  {
    id: "claudia",
    name: "Claudia Calderone",
    image: assets.testimonial_6,
    country: "switzerland",
  },
];

const socialLinks = [
  {
    label: "LinkedIn",
    name: <FaLinkedin />,
    url: "https://www.linkedin.com/in/yamil-pedroso/",
  },

  {
    label: "GitHub",
    name: <FaGithub />,
    url: "https://github.com/Yamil-Pedroso",
  },

  {
    label: "email",
    name: <BiLogoGmail />,
    url: "https://mail.google.com/mail/?view=cm&fs=1&to=yamilpedroso@gmail.com",
  },

  {
    label: "phone",
    name: <FaMobile />,
    url: "tel:+41795326519",
  },
];

const JourneyCVOverlay = ({ open, setOpen }: JourneyCVOverlayProps) => {
  const { t } = useTranslation("journey");
  const languages = t("languageList", { returnObjects: true }) as string[];
  const skillLabels: Record<string, string> = {
    "Digital Art": t("art"),
    "Design Pattern": t("pattern"),
    Monolith: t("monolith"),
    "Serv/Func": t("services"),
  };
  const [expandedExperience, setExpandedExperience] = useState<number | null>(
    0,
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.section
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            fixed inset-0 z-[100]
            h-screen overflow-y-auto
            bg-[#0d0d0d]
            font-ibm-plex-mono text-secondary
            custom-scroll
          "
        >
          <div
            className="
              sticky top-0 z-30
              flex items-center justify-between
              border-b border-neutral-800
              bg-[#0d0d0d]/90
              px-6 py-4
              backdrop-blur-xl
            "
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-green">
                {t("title")}
              </p>

              <h2 className="mt-1 font-geist text-2xl text-white">
                Yamil Pedroso
              </h2>
            </div>

            <button
              aria-label={t("close")}
              onClick={() => setOpen(false)}
              className="
                grid h-10 w-10 place-items-center
                border border-neutral-700
                bg-black text-green
                transition

                hover:bg-green
                hover:text-black
              "
            >
              <X size={18} />
            </button>
          </div>

          <div
            className="
              mx-auto grid max-w-7xl [overflow-wrap:anywhere] gap-6
              px-6 py-8

              lg:grid-cols-[300px_minmax(0,1fr)]
            "
          >
            <aside className="space-y-5">
              <div className="border border-neutral-800 bg-secondary-bg p-4">
                <div className="mb-4 h-56 overflow-hidden bg-neutral-800">
                  <img
                    src={assets.avatar}
                    alt="Yamil Pedroso"
                    className="h-full w-full object-cover"
                  />
                </div>

                <h3 className="font-geist text-xl text-white">
                  {t("profile")}
                </h3>

                <p className="mt-3 text-sm leading-relaxed">{t("intro")}</p>

                <div className="mt-5 space-y-2 text-xs">
                  <p className="text-green">● {t("available")}</p>

                  <p>{t("location")}</p>

                  <p>{t("permit")}</p>
                </div>
              </div>

              <div className="border border-neutral-800 bg-secondary-bg p-4">
                <h4 className="mb-5 text-xs uppercase tracking-[0.25em] text-green">
                  ● {t("skills")}
                </h4>

                <div className="space-y-5">
                  {Object.entries(skills).map(([category, items]) => (
                    <div key={t(`categories.${category}`)}>
                      <p className="mb-2 font-geist text-sm text-white">
                        {category}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {items.map((skill) => (
                          <span
                            key={skillLabels[skill] ?? skill}
                            className="
                border border-green/20
                bg-green/10
                px-2 py-1
                text-[10px] text-green hover:scale-115
                transition-transform duration-300
              "
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-neutral-800 bg-secondary-bg p-4">
                <h4 className="mb-4 text-xs uppercase tracking-[0.25em] text-green">
                  ● {t("languages")}
                </h4>

                <div className="space-y-2 text-sm">
                  {languages.map((lang) => (
                    <p key={lang}>{lang}</p>
                  ))}
                </div>
              </div>

              <div className="border border-neutral-800 bg-secondary-bg p-4">
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-green" />

                  <h4 className="text-[11px] uppercase tracking-[0.25em] text-green">
                    {t("connect")}
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2">
                  {socialLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      aria-label={t(link.label, { defaultValue: link.label })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        border border-neutral-800
                        bg-black/30
                        px-3 py-2
                        text-lg text-secondary
                        transition-all duration-300

                        hover:border-green/40
                        hover:text-green
                      "
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </div>

              <div className="border border-neutral-800 bg-secondary-bg p-4">
                <p className="mb-3 text-xs uppercase tracking-[0.25em] text-green">
                  ● {t("download")}
                </p>

                <div className="flex gap-3">
                  <a
                    href="/docs/CVs/Yamil_Pedroso_CV_EN_2026.pdf"
                    download
                    className="
        flex items-center gap-2
        border border-neutral-800
        bg-black/20
        px-4 py-2
        text-sm text-secondary
        transition-all duration-300

        hover:border-green/40
        hover:text-green
      "
                  >
                    <IoMdDownload size={16} />
                    EN
                  </a>

                  <a
                    href="/docs/CVs/Yamil_Pedroso_CV_DE_2026.pdf"
                    download
                    className="
        flex items-center gap-2
        border border-neutral-800
        bg-black/20
        px-4 py-2
        text-sm text-secondary
        transition-all duration-300

        hover:border-green/40
        hover:text-green
      "
                  >
                    <IoMdDownload size={16} />
                    DE
                  </a>
                </div>
              </div>
            </aside>

            <main className="space-y-6">
              <section className="border border-neutral-800 bg-secondary-bg p-5">
                <p className="mb-3 text-xs uppercase tracking-[0.25em] text-green">
                  {t("about")}
                </p>

                <h1 className="font-geist text-3xl text-white">
                  {t("headline")}
                </h1>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed">
                  {t("bio")}
                </p>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed">
                  {t("passion")}
                </p>
              </section>

              {/* EXPERIENCE */}

              <section className="grid gap-4">
                <p className="text-xs uppercase tracking-[0.25em] text-green">
                  {t("experience")}
                </p>

                {experience.map((item, index) => (
                  <motion.article
                    key={item.id}
                    initial={false}
                    className="
                      overflow-hidden
                      border border-neutral-800
                      bg-secondary-bg
                    "
                  >
                    <button
                      onClick={() =>
                        setExpandedExperience((prev) =>
                          prev === index ? null : index,
                        )
                      }
                      className="
                        flex w-full items-center gap-4
                        p-4 text-left
                        transition-colors duration-300

                        hover:bg-black/20
                      "
                    >
                      <div
                        className={`
                          h-16 w-16 shrink-0 overflow-hidden
                          border border-neutral-700
                          p-1

                        `}
                        style={{ backgroundColor: item.color }}
                      >
                        <img
                          src={item.image}
                          alt={t(`jobs.${item.id}.role`)}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="flex-1">
                        <div
                          className="
                            flex flex-col gap-2
                            md:flex-row
                            md:items-center
                            md:justify-between
                          "
                        >
                          <div>
                            <h3 className="font-geist text-lg text-white">
                              {t(`jobs.${item.id}.role`)}
                            </h3>

                            <p className="text-xs text-green">
                              {t(`jobs.${item.id}.company`)}
                            </p>
                          </div>

                          <span className="text-[10px] uppercase tracking-[0.12em] text-secondary">
                            {item.date}
                            {item.current && ` — ${t("present")}`}
                          </span>
                        </div>
                      </div>
                    </button>

                    <AnimatePresence>
                      {expandedExperience === index && (
                        <motion.div
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{
                            duration: 0.45,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-neutral-800 px-4 pb-5 pt-4">
                            <p className="whitespace-pre-line text-sm leading-relaxed text-secondary">
                              {t(`jobs.${item.id}.text`)}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                ))}
              </section>

              <section className="border border-neutral-800 bg-secondary-bg p-5">
                <div className="mb-6">
                  <p className="text-xs uppercase tracking-[0.25em] text-green">
                    ● {t("education")}
                  </p>

                  <h2 className="mt-2 font-geist text-2xl text-white">
                    {t("academic")}
                  </h2>
                </div>

                <div className="relative space-y-4">
                  <div className="absolute left-6 top-0 h-full w-px bg-neutral-800" />

                  {education.map((edu, index) => (
                    <motion.article
                      key={edu.id}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.25 }}
                      className="
          relative flex gap-4
          border border-neutral-800
          bg-black/20
          p-4
          transition-all duration-300

          hover:border-green/30
          hover:bg-black/30
        "
                    >
                      <div
                        className="
            relative z-10 grid h-12 w-12 shrink-0 place-items-center
            overflow-hidden rounded-full
            border border-neutral-700
            bg-black p-1
          "
                      >
                        <img
                          src={edu.image}
                          alt={t(`schools.${edu.id}`)}
                          className="h-full w-full rounded-full object-cover"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-center">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] uppercase tracking-[0.2em] text-green">
                            0{index + 1}
                          </span>

                          <span className="h-px flex-1 bg-neutral-800" />
                        </div>

                        <p className="mt-2 text-sm leading-relaxed text-secondary">
                          {t(`schools.${edu.id}`)}
                        </p>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </section>

              {/* TESTIMONIALS */}

              <section className="border border-neutral-800 bg-secondary-bg p-5">
                <div className="mb-6">
                  <p className="text-xs uppercase tracking-[0.25em] text-green">
                    ● {t("recommendations")}
                  </p>

                  <h2 className="mt-2 font-geist text-3xl leading-none whitespace-pre-line text-white">
                    {t("quotes")}
                  </h2>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {recommendations.map((rec) => (
                    <motion.article
                      key={rec.name}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.25 }}
                      className="
          group overflow-hidden
          border border-neutral-800
          bg-black/20
          transition-all duration-300

          hover:border-green/30
        "
                    >
                      <div
                        className="
            flex h-full flex-col
            sm:flex-row
          "
                      >
                        {/* IMAGE */}

                        <div
                          className="
              relative overflow-hidden bg-black

              h-75

              sm:h-65
              sm:w-42.5
              sm:min-w-42.5
            "
                        >
                          <img
                            src={rec.image}
                            alt={rec.name}
                            className="
                h-full w-full
                object-cover
                transition duration-500
                group-hover:scale-105
              "
                          />
                        </div>

                        <div
                          className="
              flex min-h-65 flex-1 flex-col
              justify-between
              p-5
            "
                        >
                          <div className="relative">
                            <p
                              className="
      text-sm leading-relaxed text-secondary
      line-clamp-5
    "
                            >
                              “{t(`testimonials.${rec.id}.text`)}”
                            </p>

                            <div
                              className="
      absolute left-0 top-0 z-30
      h-55 w-[115%]
      translate-y-2
      overflow-y-hidden

      border border-green/20
      bg-[#111]
      p-4

      opacity-0
      shadow-[0_10px_30px_rgba(0,0,0,0.45)]

      transition-all duration-300
      custom-scroll

      group-hover:translate-y-0
      group-hover:overflow-y-auto
      group-hover:opacity-100
    "
                            >
                              <div className="mb-3 flex gap-1 text-green">
                                ★ ★ ★ ★ ★
                              </div>

                              <p className="text-sm leading-relaxed text-secondary">
                                “{t(`testimonials.${rec.id}.text`)}”
                              </p>
                            </div>
                          </div>

                          <div className="mt-6 border-t border-neutral-800 pt-4">
                            <h4 className="font-geist text-lg text-white">
                              {rec.name}
                            </h4>

                            <p className="text-xs text-green">
                              {t(`testimonials.${rec.id}.role`)}
                            </p>
                            <p className="mt-1 text-xs text-secondary">
                              {t(rec.country)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </section>
            </main>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};

export default JourneyCVOverlay;
