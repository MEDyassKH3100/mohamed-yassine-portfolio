import { motion } from "framer-motion";
import { Download, Github, Linkedin, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/useLanguage";
import { CONTACT_EMAIL, CONTACT_PHONE, CV_DOWNLOAD_NAME, CV_URL } from "@/data/contact";

const quickLinks = [
  { key: "home", href: "#hero" },
  { key: "about", href: "#about" },
  { key: "experience", href: "#experience" },
  { key: "projects", href: "#projects" },
  { key: "contact", href: "#contact" },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <motion.h3
              className="text-2xl font-bold text-gradient mb-4"
              whileHover={{ scale: 1.02 }}
            >
              Mohamed Yassine Khlaf
            </motion.h3>
            <p className="text-muted-foreground mb-4">
              {t.footer.bio}
            </p>
            {/* Download CV Button */}
            <Button asChild variant="outline" className="group">
              <a href={CV_URL} download={CV_DOWNLOAD_NAME} hrefLang="en" type="application/pdf">
                <Download className="mr-2 h-4 w-4 group-hover:animate-bounce" />
                {t.footer.downloadCv}
              </a>
            </Button>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">{t.footer.navigation}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors link-underline"
                  >
                    {t.nav[link.key]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="font-bold mb-4">{t.footer.connect}</h4>
            <div className="flex gap-3 mb-4">
              <motion.a
                href="https://github.com/MEDyassKH3100"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-primary/20 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/mohamed-yassine-khlaf-526ba725b/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-blue-500 hover:bg-blue-500/20 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </motion.a>
            </div>
            <p className="text-sm text-muted-foreground">
              {t.contact.email}: {CONTACT_EMAIL}
            </p>
            <p className="text-sm text-muted-foreground">
              {t.footer.phoneShort}: {CONTACT_PHONE}
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © {currentYear} Mohamed Yassine Khlaf. {t.footer.rights}
            </p>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              {t.footer.madeWith} <Heart className="h-4 w-4 text-red-500 animate-pulse" />{" "}
              {t.footer.inTunisia}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
