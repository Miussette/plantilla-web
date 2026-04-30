import { useEffect, useMemo, useState } from "react";

// Datos editables de la plantilla.
// En React es comun separar contenido repetible en arreglos y luego renderizarlo con map().
const services = [
  {
    number: "01",
    title: "Diseno responsive",
    text: "La estructura se adapta a celulares, tablets y escritorio usando CSS moderno.",
  },
  {
    number: "02",
    title: "Componentes reutilizables",
    text: "La interfaz esta dividida en piezas pequenas para modificar o reutilizar facilmente.",
  },
  {
    number: "03",
    title: "Formulario validado",
    text: "El formulario revisa campos requeridos y muestra mensajes sin recargar la pagina.",
  },
];

const prices = [
  {
    name: "Inicial",
    price: "$199",
    text: "Ideal para una pagina simple de presentacion.",
    featured: false,
  },
  {
    name: "Profesional",
    price: "$399",
    text: "Incluye mas secciones, estrategia visual y formulario.",
    featured: true,
  },
  {
    name: "Avanzado",
    price: "$699",
    text: "Para sitios con integraciones, paneles o contenido dinamico.",
    featured: false,
  },
];

const stats = [
  { label: "Clientes", value: 120 },
  { label: "Proyectos", value: 48 },
  { label: "Anos de experiencia", value: 15 },
];

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // useEffect ejecuta codigo despues de que React pinta el componente.
  // Aqui escuchamos el scroll para cambiar el estilo del header.
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className={`site-header ${isScrolled || isOpen ? "is-scrolled" : ""}`}>
      <a className="brand" href="#inicio" aria-label="Ir al inicio" onClick={closeMenu}>
        <span className="brand-mark">W</span>
        <span>WebStudio</span>
      </a>

      <button
        className="nav-toggle"
        type="button"
        aria-label="Abrir menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`site-nav ${isOpen ? "is-open" : ""}`}>
        <a href="#servicios" onClick={closeMenu}>
          Servicios
        </a>
        <a href="#proyectos" onClick={closeMenu}>
          Proyectos
        </a>
        <a href="#precios" onClick={closeMenu}>
          Precios
        </a>
        <a href="#contacto" onClick={closeMenu}>
          Contacto
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <p className="eyebrow">Plantilla lista para personalizar</p>
        <h1>Construye una presencia web clara, rapida y profesional</h1>
        <p className="hero-text">
          Una base responsive hecha en React, con componentes reutilizables, estado, eventos y codigo
          documentado para modificarla sin empezar desde cero.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#contacto">
            Empezar proyecto
          </a>
          <a className="button button-secondary" href="#proyectos">
            Ver ejemplo
          </a>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section" id="servicios">
      <div className="section-heading">
        <p className="eyebrow">Servicios</p>
        <h2>Secciones utiles para una web comercial</h2>
        <p>
          Puedes cambiar los textos, colores y tarjetas para adaptarla a una empresa, portafolio,
          landing page o pagina de servicios.
        </p>
      </div>

      <div className="feature-grid">
        {services.map((service) => (
          <article className="feature-card reveal" key={service.number}>
            <span className="feature-icon">{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Project() {
  return (
    <section className="split-section" id="proyectos">
      <div className="split-media" aria-hidden="true" />
      <div className="split-content reveal">
        <p className="eyebrow">Proyecto destacado</p>
        <h2>Una base visual lista para reemplazar contenido</h2>
        <p>
          Esta zona sirve para mostrar un caso de exito, una imagen de producto, una descripcion de
          marca o cualquier bloque importante de la pagina.
        </p>
        <ul className="check-list">
          <li>Animaciones suaves al hacer scroll.</li>
          <li>Contador automatico de estadisticas.</li>
          <li>Boton para volver arriba cuando el usuario baja.</li>
        </ul>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats-band" aria-label="Estadisticas">
      {stats.map((item) => (
        <CounterStat key={item.label} label={item.label} value={item.value} />
      ))}
    </section>
  );
}

function CounterStat({ label, value }) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  // IntersectionObserver detecta cuando el contador entra en pantalla.
  // Cuando aparece, se activa la animacion numerica.
  useEffect(() => {
    const element = document.querySelector(`[data-counter="${label}"]`);

    if (!element) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [label]);

  // Cuando hasStarted cambia a true, requestAnimationFrame anima el numero.
  useEffect(() => {
    if (!hasStarted) {
      return undefined;
    }

    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setCount(Math.floor(progress * value));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [hasStarted, value]);

  return (
    <div data-counter={label}>
      <strong>{count}</strong>
      <span>{label}</span>
    </div>
  );
}

function Pricing() {
  return (
    <section className="section" id="precios">
      <div className="section-heading">
        <p className="eyebrow">Precios</p>
        <h2>Planes de ejemplo</h2>
        <p>Estos bloques son una referencia. Cambia nombres, precios y beneficios segun tu servicio.</p>
      </div>

      <div className="pricing-grid">
        {prices.map((plan) => (
          <article
            className={`price-card reveal ${plan.featured ? "price-card-featured" : ""}`}
            key={plan.name}
          >
            <h3>{plan.name}</h3>
            <p className="price">{plan.price}</p>
            <p>{plan.text}</p>
            <a className={`button ${plan.featured ? "button-primary" : "button-outline"}`} href="#contacto">
              Solicitar
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState({ type: "", message: "" });

  // Maneja el envio del formulario sin recargar la pagina.
  // Para enviar datos reales se puede reemplazar esta logica por fetch() hacia una API.
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim();
    const message = String(formData.get("message")).trim();

    if (!name || !email || !message) {
      setStatus({ type: "error", message: "Completa todos los campos antes de enviar." });
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setStatus({ type: "error", message: "Ingresa un correo electronico valido." });
      return;
    }

    setStatus({
      type: "success",
      message: "Mensaje validado correctamente. Conecta un backend para enviarlo.",
    });
    event.currentTarget.reset();
  };

  return (
    <section className="contact-section" id="contacto">
      <div>
        <p className="eyebrow">Contacto</p>
        <h2>Conversemos sobre tu sitio</h2>
        <p>
          El formulario usa estado de React para validar los datos y mostrar una respuesta en pantalla.
          Para enviar correos reales se debe conectar a un backend o servicio externo.
        </p>
      </div>

      <form className="contact-form reveal" onSubmit={handleSubmit} noValidate>
        <label>
          Nombre
          <input type="text" name="name" placeholder="Tu nombre" required />
        </label>
        <label>
          Email
          <input type="email" name="email" placeholder="correo@ejemplo.com" required />
        </label>
        <label>
          Mensaje
          <textarea name="message" rows="5" placeholder="Cuentame que necesitas" required />
        </label>
        <button className="button button-primary" type="submit">
          Enviar mensaje
        </button>
        <p className={`form-status ${status.type ? `is-${status.type}` : ""}`} role="status">
          {status.message}
        </p>
      </form>
    </section>
  );
}

function ScrollTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 520);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <button
      className={`scroll-top ${isVisible ? "is-visible" : ""}`}
      type="button"
      aria-label="Volver arriba"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ↑
    </button>
  );
}

function RevealOnScroll() {
  // Este componente no pinta HTML visible.
  // Solo agrega la clase is-visible a los elementos .reveal cuando aparecen en pantalla.
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
    };
  }, []);

  return null;
}

export default function App() {
  // useMemo deja claro que estas secciones son la composicion principal de la pagina.
  // No es obligatorio aqui, pero sirve como ejemplo de organizacion en React.
  const sections = useMemo(
    () => [<Hero key="hero" />, <Services key="services" />, <Project key="project" />, <Stats key="stats" />, <Pricing key="pricing" />, <Contact key="contact" />],
    []
  );

  return (
    <>
      <Header />
      <main>{sections}</main>
      <ScrollTopButton />
      <footer className="site-footer">
        <p>&copy; 2026 WebStudio. Plantilla React editable para proyectos web.</p>
      </footer>
      <RevealOnScroll />
    </>
  );
}
