import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";
import Section from "./Section";

const education = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    dates: "Aug 2022 – Present",
    grade: "8.70 CGPA",
    icon: GraduationCap,
    highlights: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Database Management",
      "Computer Networks",
      "System Design",
    ],
  },
  {
    degree: "Class XII — ISC Board",
    institution: "City Montessori School",
    location: "Lucknow, Uttar Pradesh",
    dates: "Apr 2020 – Jul 2021",
    grade: "99.25%",
    icon: BookOpen,
    highlights: [
      "Mathematics",
      "Physics",
      "Chemistry",
      "Computer Science",
    ],
  },
];

export default function Education() {
  return (
    <Section id="education">
      <div className="mb-12">
        <h2 className="text-3xl md:text-4xl font-bold theme-text mb-3">
          Education
        </h2>
        <div className="w-12 h-1 bg-blue-500 rounded" />
      </div>

      <div className="space-y-6">
        {education.map((edu, index) => {
          const Icon = edu.icon;
          return (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl theme-surface transition-colors"
            >
              <div className="flex flex-col sm:flex-row items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-blue-500" strokeWidth={1.75} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-base font-bold theme-text">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-semibold text-blue-500">
                        {edu.institution}
                      </p>
                      <p className="text-xs theme-text-subtle mt-0.5">
                        {edu.location} · {edu.dates}
                      </p>
                    </div>
                    <div className="px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-500 text-sm font-bold shrink-0 self-start">
                      {edu.grade}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {edu.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-2.5 py-0.5 rounded-md text-xs font-medium border bg-blue-500/10 text-blue-500 border-blue-500/20"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
