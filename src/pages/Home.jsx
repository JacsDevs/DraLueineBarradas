import { useEffect, useLayoutEffect } from "react";
import FAQSection from "../components/FAQSection";
import dralueinebarradas from "../assets/dralueinebarradas.webp"
import DraLueine from "../assets/lueine-barradas.webp"
import BlogSection from "../components/BlogSection"
import TestimonialsSection from "../components/TestimonialsSection";
import EnvironmentSection from "../components/EnvironmentSection";
import { PiClock, PiPhone, PiMapPinArea } from "react-icons/pi";
import WhatsAppButton from "../components/WhatsAppButton";
import { Helmet } from "react-helmet-async";
import { LuStethoscope, LuHeartPulse, LuActivity, LuClipboardCheck, LuShieldBan, LuGauge, LuHeart,
  LuHeartCrack, LuScale, LuTestTubeDiagonal, LuDroplet, LuMoon, LuCigaretteOff, LuWaves, LuChevronsDown
 } from "react-icons/lu";

const buildSrcSet = (src) => (src ? `${src} 1x, ${src} 2x` : undefined);
const SITE_URL = "https://www.dralueinebarradas.com.br";

const SERVICES = [
  { icon: LuStethoscope, title: "Consulta de rotina" },
  { icon: LuHeartPulse, title: "Check-up Cardiológico" },
  { icon: LuActivity, title: "Avaliação e Liberação para Atividade Física" },
  { icon: LuClipboardCheck, title: "Consultas Pré-operatórias" },
  { icon: LuShieldBan, title: "Prevenção de Doenças Cardiovasculares" },
  { icon: LuGauge, title: "Hipertensão Arterial" },
  { icon: LuHeart, title: "Doença Arterial Coronariana" },
  { icon: LuHeartCrack, title: "Infarto Agudo do Miocárdio" },
  { icon: LuHeartPulse, title: "Insuficiência Cardíaca" },
  { icon: LuWaves, title: "Arritmias Cardíacas" },
  { icon: LuScale, title: "Obesidade e Síndrome Metabólica" },
  { icon: LuTestTubeDiagonal, title: "Colesterol e Triglicerídeos Elevados" },
  { icon: LuDroplet, title: "Diabetes Mellitus" },
  { icon: LuMoon, title: "Avaliação do Sono e Apneia do Sono" },
  { icon: LuCigaretteOff, title: "Tratamento do Tabagismo" },
];

export default function Home(){

  useEffect(() => {
    const sectionId = new URL(window.location.href).hash.substring(1);
    if (sectionId) {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 90;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  }, []);

  useLayoutEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("main > section:not(.hero)")
    );

    if (!sections.length) {
      return;
    }

    sections.forEach((section, index) => {
      section.classList.add("scroll-reveal");
      section.style.setProperty("--reveal-delay", `${Math.min(index * 60, 240)}ms`);
    });

    const revealIfInView = () => {
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < viewportHeight * 0.92) {
          section.classList.add("is-visible");
        }
      });
    };

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        // Seções muito altas (ex.: "serviços" no mobile) podem nunca atingir ratio alto.
        threshold: 0.01,
        rootMargin: "0px 0px -8% 0px",
      }
    );

    // Evita tela em branco em mobile: revela o que já está no viewport no load
    revealIfInView();

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return(
    <main>

      <Helmet>
        <title>Dra. Lueine Barradas | Clínica Geral e Cardiologia Clínica em Bragança, PA</title>
        <meta
          name="description"
          content="Consultas médicas em Cardiologia e Obesidade em Bragança, PA"
        />
        <meta
          name="keywords"
          content="cardiologia em Bragança Pará, médica em Bragança, clínica geral, consulta cardiológica, check-up cardiológico, hipertensão, prevenção cardiovascular, Dra. Lueine Barradas"
        />
        <meta name="author" content="Dra. Lueine Barradas" />
        <meta name="robots" content="index,follow" />
        <meta name="geo.region" content="BR-PA" />
        <meta name="geo.placename" content="Bragança" />
        <meta name="geo.position" content="-1.0643814;-46.7640428" />
        <meta name="ICBM" content="-1.0643814, -46.7640428" />
        <link rel="preload" as="image" href={dralueinebarradas} fetchPriority="high" />
        <link rel="canonical" href={`${SITE_URL}/`} />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:site_name" content="Dra. Lueine Barradas" />
        <meta property="og:title" content="Dra. Lueine Barradas | Clínica Geral e Cardiologia Clínica em Bragança, PA" />
        <meta
          property="og:description"
          content="Consultas médicas em Cardiologia e Obesidade em Bragança, PA"
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Dra. Lueine Barradas | Clínica Geral e Cardiologia Clínica em Bragança, PA" />
        <meta
          name="twitter:description"
          content="Consultas médicas em Cardiologia e Obesidade em Bragança, PA"
        />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "MedicalClinic",
                  "@id": "${SITE_URL}/#clinic",
                  "name": "Dra. Lueine Barradas",
                  "url": "${SITE_URL}/",
                  "image": "${SITE_URL}/favicon.ico",
                  "telephone": "+55 91 98580-7373",
                  "address": {
                    "@type": "PostalAddress",
                    "streetAddress": "Rua Nazeazeno Ferreira, 50 - Padre Luiz",
                    "addressLocality": "Bragança",
                    "addressRegion": "PA",
                    "addressCountry": "BR"
                  },
                  "geo": {
                    "@type": "GeoCoordinates",
                    "latitude": -1.0643814,
                    "longitude": -46.7640428
                  },
                  "areaServed": {
                    "@type": "City",
                    "name": "Bragança",
                    "addressRegion": "PA",
                    "addressCountry": "BR"
                  },
                  "medicalSpecialty": ["Cardiology", "GeneralPractice"],
                  "openingHoursSpecification": [
                    {
                      "@type": "OpeningHoursSpecification",
                      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                      "opens": "08:00",
                      "closes": "18:00"
                    }
                  ]
                },
                {
                  "@type": "Physician",
                  "@id": "${SITE_URL}/#physician",
                  "name": "Dra. Lueine Barradas",
                  "url": "${SITE_URL}/",
                  "image": "${SITE_URL}/favicon.ico",
                  "medicalSpecialty": ["Cardiology", "GeneralPractice"],
                  "worksFor": { "@id": "${SITE_URL}/#clinic" }
                },
                {
                  "@type": "FAQPage",
                  "@id": "${SITE_URL}/#faq",
                  "mainEntity": [
                    {
                      "@type": "Question",
                      "name": "Quais são os métodos de pagamento aceitos?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Aceitamos Pix, cartão de crédito, cartão de débito e dinheiro, para sua maior comodidade."
                      }
                    },
                    {
                      "@type": "Question",
                      "name": "Quanto tempo dura a consulta?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "A consulta tem duração aproximada de 60 minutos, pois envolve uma avaliação clínica detalhada, incluindo histórico médico, fatores de risco cardiovasculares, hábitos de vida e definição de um plano de cuidado individualizado."
                      }
                    },
                    {
                      "@type": "Question",
                      "name": "Há contato telefônico após a consulta?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "O contato é realizado exclusivamente para orientações administrativas e esclarecimento de dúvidas pontuais, quando necessário. Demandas clínicas são avaliadas em consulta, garantindo segurança e qualidade do cuidado."
                      }
                    }
                  ]
                }
              ]
            }
          `}
        </script>
      </Helmet>

      <section id="inicio" className="hero">
        <div className="hero-overlay"></div>

        <div className="hero-container">

          {/* TEXTO */}
          <div className="hero-text">
            <h1>Dra. Lueine Barradas</h1>
            <span className="hero-label">Médica · CRM-PA 18364</span>
            <p className="hero-specialty">Cardiologia Clínica e Obesidade</p>
            <p><strong>Onde:</strong> presencial na Cuidar-se, Bragança-PA, e online</p>
            <p><strong>Formação:</strong> Medicina pela UNIVALI · Pós-graduação em Cardiologia</p>

            <div className="hero-actions">
              <WhatsAppButton className="hero-btn primary" />
            </div>
          </div>

          {/* IMAGEM */}
          <div className="hero-image">
            <img
              src={dralueinebarradas}
              srcSet={buildSrcSet(dralueinebarradas)}
              sizes="(max-width: 768px) 90vw, 45vw"
              alt="Dra. Lueine Barradas - CRM PA 18364"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          </div>

        </div>

        <div className="hero-scroll">
          <LuChevronsDown />
        </div>
      </section>

      <TestimonialsSection/>

      <section id="servicos">

        <header className="section-header">
          <span className="label">SERVIÇOS</span>
          <h2>O que eu posso te ajudar?</h2>
        </header>

        <ul className="cards-grid services-list">
          {SERVICES.map(({ icon, title }) => {
            const Icon = icon;
            return (
              <li className="card service-card" key={title}>
                <div className="card-icon-container">
                  <Icon className="icon" aria-hidden="true" />
                </div>
                <h3>{title}</h3>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="sobre" className="about">
        <header className="section-header">
          <span className="label">SOBRE MIM</span>
          <h2>Conheça a Dra. Lueine Barradas</h2>
          <div className="about-crm">
            CRM PA 18364
          </div>
        </header>
        <div className="about-container">

          {/* IMAGEM */}
          <div className="about-image">
            <img
              src={DraLueine}
              srcSet={buildSrcSet(DraLueine)}
              sizes="(max-width: 768px) 90vw, 45vw"
              alt="Dra. Lueine Barradas"
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* TEXTO */}
          <div className="about-content">

            <div className="about-image-mobile">
              <img
                src={DraLueine}
                srcSet={buildSrcSet(DraLueine)}
                sizes="(max-width: 768px) 90vw, 45vw"
                alt="Dra. Lueine Barradas"
                loading="lazy"
                decoding="async"
              />
            </div>

            <p>
              Sou a Dra. Lueine Castro Barradas, médica formada pela Universidade do Vale do Itajaí (UNIVALI), com pós-graduação em Cardiologia e em Imunização Humana no Serviço Privado. Atendo em Bragança, no Pará, quem busca uma cardiologia de precisão, atualizada e baseada em evidências, com decisões que fazem sentido para a história e a rotina de cada pessoa.
            </p>

            <p>
              Minha atuação reúne prevenção cardiovascular, tratamento da obesidade e acompanhamento de doenças do coração. Realizo check-ups e acompanho pessoas com hipertensão, diabetes e colesterol elevado. No cuidado da obesidade, avalio como o peso, o sono, os hábitos e a saúde metabólica se relacionam com o risco cardiovascular. A partir daí, traçamos metas e ajustamos o tratamento conforme sua evolução.
            </p>

            <p>
              Também acompanho pacientes com insuficiência cardíaca, quem já teve infarto ou passou por cateterismo cardíaco e quem precisa investigar um achado como o aumento do tamanho do coração, conhecido como “coração grande”.
            </p>

            <p>
              Na consulta, reservo tempo para ouvir o que trouxe você até mim e explicar o que os exames mostram no seu caso. Quero que você saia sabendo o que merece atenção agora, quais são os próximos passos e como vamos acompanhar sua saúde ao longo do tempo.
            </p>

            <p className="about-space">
              Cuidar com presença, ciência e propósito.
            </p>
          </div>
        </div>
        <WhatsAppButton
          className="about-button"
        />
      </section>

      <FAQSection/>

      <BlogSection/>

      <EnvironmentSection/>

      <section id="contato" className="contact">
        <div className="contact-grid">
          <div className="map-wrapper">
            <iframe
              title="Mapa consultório"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.1!2d-46.7640428!3d-1.0643814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x92aedebe4eff9661%3A0xef1cb63a45e1ec23!2sAv.%20Nazeazeno%20Ferreira%2C%2050!5e0!3m2!1spt-BR!2sbr"
              loading="lazy">
            </iframe>
          </div>

          <div className="map-text">
            <header className="section-header">
              <span className="label">CONTATO</span>
              <h2>Entre em contato conosco</h2>
            </header>

            <div className="contact-card">
              <div className="card-icon-container">
                <PiClock className="icon" />
              </div>
              <div>
                <strong>Horário de funcionamento:</strong>
                <p>Segunda a Sexta | 08h às 18h</p>
              </div>
            </div>

            <div className="contact-card">
              <div className="card-icon-container">
                <PiMapPinArea className="icon" />
              </div>
              <div>
                <strong>Endereço</strong>
                <p>
                  Rua Nazeazeno Ferreira, 50 - Padre Luiz, próximo ao CAPS Infantil, Bragança - PA
                </p>
              </div>
            </div>

            <div className="contact-card">
              <div className="card-icon-container">
                <PiPhone className="icon" />
              </div>
              <div>
                <strong>Telefone</strong>
                <p>
                  (91) 98580-7373
                </p>
              </div>
            </div>

            <WhatsAppButton className="about-button"/>
          </div>

        </div>
      </section>

    </main>
  )
}
