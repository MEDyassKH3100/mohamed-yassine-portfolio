import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experiences } from "@/data/experiences";
import { useLanguage } from "@/i18n/useLanguage";

export function ExperienceSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="experience" className="section-padding">
      <div className="container-custom">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4">
            <span className="text-gradient">{t.experience.titleHighlight}</span> {t.experience.titleEnd}
          </h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
            {t.experience.subtitle}
          </p>
        </AnimatedSection>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <AnimatedSection key={exp.company} delay={index * 0.15} direction={index % 2 === 0 ? "left" : "right"}>
              <motion.div
                className="glass rounded-2xl overflow-hidden card-hover"
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="p-6 md:p-8">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Briefcase className="h-5 w-5 text-primary" />
                        <h3 className="text-xl md:text-2xl font-bold">{exp.company}</h3>
                      </div>
                      <p className="text-lg text-primary font-medium">{exp.role[lang]}</p>
                    </div>
                    <div className="flex flex-col gap-1 text-muted-foreground text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.period[lang]}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location[lang]}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6">{exp.description[lang]}</p>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3">{t.experience.achievements}</h4>
                    <ul className="grid md:grid-cols-2 gap-2">
                      {exp.achievements.map((achievement) => (
                        <li key={achievement.en} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{achievement[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Gradient border at bottom */}
                <div className="h-1 bg-gradient-to-r from-primary via-blue-500 to-primary" />
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
