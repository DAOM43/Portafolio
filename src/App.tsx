import { useEffect } from "react";
import { Container, Nav, Navbar, Row, Col, Card, Button,} from "react-bootstrap";
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram, } from "react-icons/fa";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiBootstrap,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiJson
} from "react-icons/si";

function App() {
  // ----- Tipos -----
  type Investigacion = {
    title: string;
    resumen: string;
    pdf: string;
    thumb?: string;
  };

  type Proyecto = {
    nombre: string;
    stack: string[];
    sitio?: string;
    github?: string;
    thumb?: string;
    descripcion?: string; 
  };
  
  type TechInfo = { label: string; Icon: React.ComponentType<{ className?: string }> };

const TECH: Record<string, TechInfo> = {
  HTML:       { label: "HTML",       Icon: SiHtml5 },
  CSS:        { label: "CSS",        Icon: SiCss3 },
  JavaScript: { label: "JavaScript", Icon: SiJavascript },
  React:      { label: "React",      Icon: SiReact },
  Bootstrap:  { label: "Bootstrap",  Icon: SiBootstrap },
  Vite:       { label: "Vite",       Icon: SiVite },
  "Node.js":  { label: "Node.js",    Icon: SiNodedotjs },
  Express:    { label: "Express",    Icon: SiExpress },
  JSON:       { label: "JSON",       Icon: SiJson },
};

  // ----- DATA: Investigaciones -----
  const investigaciones: Investigacion[] = [
    {
      title: "Glosario de Siglas",
      resumen: "Glosario de siglas utilizado en el curso (UMG).",
      pdf: `${import.meta.env.BASE_URL}docs/Glosario-de-Siglas.pdf`,
      thumb: "/img/glosario.jpg"
    },
    {
      title: "Formulario e Investigación",
      resumen:
        "Investigación sobre formularios HTML/CSS, tipos de input y buenas prácticas.",
      pdf: `${import.meta.env.BASE_URL}docs/Formulario-e-Investigacion.pdf`,
      thumb: "/img/formulario.jpg"
    }
  ];

  // ----- DATA: Proyectos -----
  const proyectos: Proyecto[] = [
    {
      nombre: "Currículum Vitae (Hoja de Vida)",
      stack: ["HTML", "CSS", "Bootstrap"],
      github: "https://github.com/DAOM43/CV",
      sitio: "https://hojadevida-murex.vercel.app/",
      thumb: "/img/cv.jpg",
      descripcion:
      "Sitio personal tipo CV con secciones de perfil, habilidades y experiencia, diseñado responsivo con Bootstrap."
    },
    {
      nombre: "Formulario Web",
      stack: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/DAOM43/formulario-web",
      sitio: "https://formulario-web-zkfg.vercel.app/",
      thumb: "/img/formulario-web.jpg",
      descripcion:
      "Formulario validado en cliente (JS) con estilos personalizados. Incluye campos, validaciones y feedback visual."
    },
    {
      nombre: "Diseño Responsivo",
      stack: ["HTML", "CSS", "Media Queries"],
      github: "https://github.com/DAOM43/Dise-o-Responsivo",
      sitio: "https://dise-o-responsivo.vercel.app/",
      thumb: "/img/responsivo.jpg",
      descripcion:
      "Landing totalmente adaptable que aplica mobile-first, CSS Grid/Flexbox y media queries. Muestra patrones de navegación y tarjetas que se reorganizan fluidamente en móvil, tablet y escritorio."
    },
    {
      nombre: "API REST",
      stack: ["Node.js", "Express", "JSON"],
      github: "https://github.com/DAOM43/API",
      thumb: "/img/api.jpg",
      descripcion:
      "API REST con Express y JSON. Estructura de rutas y controladores lista para integrar con frontend o docs Swagger."
    }
  ];

  // ----- ScrollSpy Fix -----
  useEffect(() => {
  // @ts-expect-error -- Bootstrap añade 'window.bootstrap' en runtime
    if (window.bootstrap && document.body) {
      document.body.dispatchEvent(new Event("activate.bs.scrollspy"));
    }
  }, []);

  // ----- RENDER -----
  return (
    <>
      {/* NAVBAR */}
      <Navbar
        id="mainNav"
        expand="lg"
        className="navbar-dark fixed-top glass"
        style={{ backdropFilter: "blur(6px)" }}
      >
        <Container>
          <Navbar.Brand href="#home" className="fw-bold">
            &lt; D. Ojeda /&gt;
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="nav" />
          <Navbar.Collapse id="nav" className="justify-content-end">
            <Nav>
              <Nav.Link href="#sobre-mi">Sobre mí</Nav.Link>
              <Nav.Link href="#investigaciones">Investigaciones</Nav.Link>
              <Nav.Link href="#proyectos">Proyectos</Nav.Link>
              <Nav.Link href="#logros">Logros</Nav.Link>
              <Nav.Link href="#contacto">Contacto</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* HERO */}
      <header id="home" className="hero">
        <Container>
          <Row className="align-items-center gy-4 flex-column-reverse flex-md-row">
            <Col md={7}>
              <div className="subtitle mb-2">Hola, soy</div>
              <h1 className="mb-2">Daniel Antonio Ojeda Martínez</h1>
              <div className="h4 text-info-emphasis mb-3">
                Estudiante de Ingeniería en Sistemas
              </div>
              <p className="lead mb-3">
                Universidad Mariano Gálvez – Centro Chiquimulilla
              </p>

              <ul className="list-unstyled text-secondary mb-4">
                <li className="mb-1">
                  <strong className="text-light">Carnet:</strong> UMG-1790-22-8309
                </li>
                <li className="mb-1">
                  <strong className="text-light">Sede:</strong> Chiquimulilla
                </li>
              </ul>

              <div className="d-flex gap-3 fs-4">
                <a href="#" className="text-light text-decoration-none"><FaLinkedin /></a>
                <a href="#" className="text-light text-decoration-none"><FaGithub /></a>
                <a href="#" className="text-light text-decoration-none"><FaTwitter /></a>
                <a href="#" className="text-light text-decoration-none"><FaInstagram /></a>
              </div>
            </Col>

            <Col md={4}>
              <div className="glass p-4 rounded-4 id-card text-center">
                <img
                  src="/umg-logo.png"
                  alt="Logo Universidad Mariano Gálvez"
                  className="img-fluid mb-3"
                  style={{ maxHeight: 160, objectFit: "contain" }}
                />
                <hr className="border-secondary opacity-25" />
                <div className="small text-secondary">Credencial Estudiantil</div>
                <div className="fw-bold mt-1 text-light">
                  Daniel Antonio Ojeda Martínez
                </div>
                <div className="text-secondary">Ingeniería en Sistemas</div>
                <div className="mt-3">
                  <span className="badge bg-secondary-subtle text-light-emphasis border">
                    Carnet: UMG-1790-22-8309
                  </span>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </header>

      {/* SOBRE MI */}
      <section id="sobre-mi" className="section">
        <Container>
          <h2 className="section-title text-center">¿Quién soy?</h2>
          <Row className="gy-4 align-items-center">
            <Col md={3}>
              <div className="glass p-3 rounded-4">
                <img
                  src="/Fotopersonal.png"
                  className="img-fluid rounded-4"
                  alt="Foto personal"
                />
              </div>
            </Col>
            <Col md={7}>
              <p>
                Soy Daniel Antonio Ojeda. Me apasionan la tecnología, la programación y el diseño. Estudio Ingeniería en Sistemas en la Universidad Mariano Gálvez de Guatemala y me enfoco en el desarrollo Front-End. Este portafolio reúne tareas, investigaciones y proyectos del curso como una forma clara de mostrar lo que he aprendido.
              </p>
              <p>
                Al construir este portafolio prioricé la organización del contenido, el diseño responsivo y la accesibilidad, además de documentar cada avance. Mi objetivo es mantener un espacio vivo donde registre mejoras, reflexiones y nuevos aprendizajes.
              </p>
            </Col>
          </Row>

          <Row className="gy-4 mt-4">
            {[
              {
                title: "Diseño Responsivo",
                text:
                  "Interfaces que se adaptan a teléfono, tablet y escritorio con enfoque mobile-first, CSS Grid/Flex y breakpoints bien definidos. Imágenes optimizadas y tipografía fluida para una lectura cómoda."
              },
              {
                title: "Tecnologías que uso",
                text:
                  "React y Vite para el front, Bootstrap para prototipar rápido, Git/GitHub para versionar y Vercel para desplegar. Consumo APIs REST y manejo integración básica con Node/Express."
              },
              {
                title: "Calidad y accesibilidad",
                text:
                  "Bases sólidas de accesibilidad: HTML semántico, foco claramente visible, texto alternativo en las imágenes y controles amplios y legibles. De este modo, cualquier persona puede utilizar el sitio con comodidad."
              }
            ].map((item, i) => (
              <Col md={4} key={i}>
                <Card className="glass h-100">
                  <Card.Body className="p-4">
                    <Card.Title className="fw-bold">{item.title}</Card.Title>
                    <Card.Text className="text-secondary">{item.text}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* INVESTIGACIONES */}
      <section id="investigaciones" className="section">
        <Container>
          <h2 className="section-title text-center">Investigaciones</h2>
          <Row className="gy-4">
            {investigaciones.map((paper) => (
              <Col md={4} key={paper.title}>
                <Card className="glass h-100">
                  {paper.thumb ? (
                    <Card.Img variant="top" src={paper.thumb} className="cover-img" />
                  ) : (
                    <div className="ratio ratio-16x9 bg-secondary-subtle rounded-top-4" />
                  )}
                  <Card.Body>
                    <Card.Title className="fw-bold text-brand">{paper.title}</Card.Title>
                    <Card.Text className="text-secondary">{paper.resumen}</Card.Text>
                    <Button
                      size="sm"
                      className="btn-brand"
                      as="a"
                      href={paper.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ver
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* PROYECTOS */}
<section id="proyectos" className="section">
  <Container>
    <h2 className="section-title text-center mb-4">Proyectos</h2>
    <Row className="gy-4 justify-content-center">
      {proyectos.map((proj) => (
        <Col key={proj.nombre} xs={12} md={6} lg={5}>
          <Card className="glass glow h-100 border-0 rounded-4 overflow-hidden">
            {proj.thumb ? (
              <Card.Img
                variant="top"
                src={proj.thumb}
                alt={`Portada de ${proj.nombre}`}
                className="cover-img"
              />
            ) : (
              <div className="ratio ratio-16x9 bg-secondary-subtle rounded-top-4 d-flex align-items-center justify-content-center">
                <span className="text-muted fs-4 fw-semibold">{proj.nombre}</span>
              </div>
            )}

            <Card.Body className="p-4">
              <Card.Title className="fw-bold text-brand mb-2">
                {proj.nombre}
              </Card.Title>

              {/* Píldoras con icono (únicas) */}
              <div className="d-flex flex-wrap gap-2 mb-2">
                {proj.stack.map((key) => {
                  const t = TECH[key];
                  return t ? (
                    <span key={key} className="tech-pill">
                      <t.Icon className="tech-icon" />
                      {t.label}
                    </span>
                  ) : (
                    <span key={key} className="tech-pill">{key}</span>
                  );
                })}
              </div>

              {/* Descripción breve */}
              {proj.descripcion && (
                <Card.Text className="text-secondary mb-3">
                  {proj.descripcion}
                </Card.Text>
              )}

              <div className="d-flex flex-wrap gap-2">
                {proj.sitio && (
                  <Button
                    size="sm"
                    className="btn-brand"
                    as="a"
                    href={proj.sitio}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Sitio Web
                  </Button>
                )}
                {proj.github && (
                  <Button
                    size="sm"
                    variant="outline-light"
                    as="a"
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </Button>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  </Container>
</section>

      {/* LOGROS */}
 <section id="logros" className="section">
  <Container>
    <h2 className="section-title text-center">Logros</h2>

    <Row className="justify-content-center">
      <Col md={10} lg={8}>
        <Card className="glass h-100 rounded-4 overflow-hidden">
          {/* Portada que NO se recorta */}
          <div className="ratio ratio-16x9 bg-secondary-subtle">
            <img
              src="/img/cert-fcc-front-end-libraries.jpg"
              alt="Certificado freeCodeCamp - Front End Development Libraries"
              className="w-100 h-100 object-fit-contain rounded-top-4"
              loading="lazy"
            />
          </div>

          <Card.Body className="p-4">
            <Card.Title className="fw-bold text-brand mb-2">
              freeCodeCamp — Front End Development Libraries
            </Card.Title>

            <Card.Text className="text-secondary mb-3">
              Certificación en Bootstrap, jQuery, Sass, React y Redux.
            </Card.Text>

            <div className="d-flex flex-wrap gap-2">
              <Button
                size="sm"
                className="btn-brand"
                as="a"
                href="https://www.freecodecamp.org/certification/daniel2yuu/front-end-development-libraries"
                target="_blank"
                rel="noopener noreferrer"
              >
                Ver certificado
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  </Container>
</section>

      {/* CONTACTO */}
      <section id="contacto" className="section">
        <Container>
          <h2 className="section-title text-center">Contacto</h2>
          <Row className="gy-4">
            <Col md={6}>
              <Card className="glass contact-contrast">
                <Card.Body className="p-4">
                  <form onSubmit={(e) => e.preventDefault()}>
                    <div className="mb-3">
                      <label className="form-label">Tu nombre</label>
                      <input className="form-control" placeholder="Escribe tu nombre" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Tu correo</label>
                      <input type="email" className="form-control" placeholder="correo@dominio.com" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Tu mensaje</label>
                      <textarea className="form-control" rows={4} placeholder="Escribe tu mensaje aquí"></textarea>
                    </div>
                    <Button type="submit" className="btn-brand px-4">
                      Enviar
                    </Button>
                  </form>
                </Card.Body>
              </Card>
            </Col>
          {/* Columna derecha: redes con estilo ilustrado */}
<Col md={6}>
  <Card className="glass contact-contrast social-card h-100">
    <Card.Body className="p-4 d-flex flex-column align-items-center text-center">

      {/* Pastilla de ubicación */}
      <div className="location-pill mb-3">
        <span className="dot" />
        <span>Guatemala</span>
      </div>

      {/* Ilustración (pon tu imagen en public/img/) */}
      <img
        src="/img/social-illustration.png"   /* o .svg */
        alt="Redes sociales"
        className="social-illustration mb-3"
        loading="lazy"
      />

      {/* Título */}
      <h5 className="social-title mb-3">Redes Sociales</h5>

      {/* Íconos */}
          <div className="social-icons d-flex gap-3">
            <a aria-label="LinkedIn" href="#" target="_blank" rel="noopener noreferrer">
             <FaLinkedin />
              </a>
              <a aria-label="Instagram" href="#" target="_blank" rel="noopener noreferrer">
               <FaInstagram />
               </a>
               <a aria-label="Twitter" href="#" target="_blank" rel="noopener noreferrer">
               <FaTwitter />
               </a>
              <a aria-label="GitHub" href="#" target="_blank" rel="noopener noreferrer">
               <FaGithub />
               </a>
              </div>

              </Card.Body>
             </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* FOOTER */}
      <footer className="footer py-4 mt-4">
        <Container className="d-flex flex-column flex-md-row justify-content-between gap-3">
          <div>Aprendiendo, creando y mejorando cada día.</div>
          <div className="text-md-end">© {new Date().getFullYear()} Daniel Ojeda</div>
        </Container>
      </footer>
    </>
  );
}

export default App;