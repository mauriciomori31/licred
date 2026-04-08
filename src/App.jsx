import React, { useEffect, useState, useRef } from 'react';
import FloatingLines from './components/FloatingLines/FloatingLines';

function Counter({ target, duration, start, prefix = '', suffix = '' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    
    let startTime;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [start, target, duration]);

  return <span className="elementor-counter-number">{prefix}{count.toLocaleString()}{suffix}</span>;
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [isMobile, setIsMobile] = useState(false);
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    mensagem: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [countersVisible, setCountersVisible] = useState(false);
  const countersRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    // Replace feather icons on each render if needed, or better use react-feather
    if (window.feather) {
      window.feather.replace();
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setCountersVisible(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (countersRef.current) {
      observer.observe(countersRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-wrapper">
      {/* Navigation */}
      <nav className={`glass nav-bar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <div className="logo">
            <img src="/licred.png" alt="Licred Logo" className="logo-image" />
            <div className="logo-info">
              <span className="logo-text">LICRED</span>
              <span className="logo-tag">advice solution</span>
            </div>
          </div>
          <ul className="nav-links">
            <li><a href="#home">Início</a></li>
            <li><a href="#servicos">Serviços</a></li>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button onClick={toggleTheme} className="theme-toggle" title="Alternar tema">
              <i data-feather={theme === 'light' ? 'moon' : 'sun'}></i>
            </button>
            <a href="#indicacoes" className="btn btn-warning">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-award"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
              Indique e Ganhe
            </a>
            <a href="#contato" className="btn btn-primary">Entrar em contato</a>
          </div>
          <button className="mobile-menu-btn">
            <i data-feather="menu"></i>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg">
          <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
            <FloatingLines 
              enabledWaves={["top","middle","bottom"]}
              lineCount={isMobile ? [3, 4, 3] : [5, 6, 5]}
              lineDistance={isMobile ? [8, 8, 8] : [5, 5, 5]}
              bendRadius={5}
              bendStrength={-0.5}
              interactive={!isMobile}
              parallax={!isMobile}
              linesGradient={theme === 'light' ? ['#0ced1b', '#07cf39', '#ffffff'] : ['#0ced1b', '#07cf39', '#0F172A']}
            />
          </div>
        </div>
        <div className="container hero-container">
          <div className="hero-content">
            <span className="badge">Especialista desde 2007</span>
            <h1>Está com financiamento atrasado?</h1>
            <p>Precisa quitar o financiamento do seu veículo e não sabe por onde começar? Você está no lugar certo! Conseguimos até 70% de desconto em negociações bancárias.</p>
            <div className="hero-actions">
              <a href="#contato" className="btn btn-large btn-primary glow-primary">Atendimento Online Personalizado</a>
              <a href="#servicos" className="btn btn-large btn-outline">Ver como funciona</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="video-container glass" style={{ boxShadow: '0 20px 50px -20px rgba(16, 185, 129, 0.5)' }}>
              <video className="video-element" controls poster="licred.png" autoPlay muted loop playsInline>
                <source src="https://licred.com/wp-content/uploads/2024/11/LICRED.mp4" type="video/mp4" />
                Seu navegador não suporta o formato de vídeo.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container stats-grid glass">
          <div className="stat-item">
            <i data-feather="shield"></i>
            <h3>Confiança</h3>
            <p>Há mais de 15 anos nossos clientes confiam em nosso trabalho.</p>
          </div>
          <div className="stat-item">
            <i data-feather="clock"></i>
            <h3>Experiência</h3>
            <p>Desde 2007 fazendo acordos conciliatórios com bancos.</p>
          </div>
          <div className="stat-item">
            <i data-feather="award"></i>
            <h3>Excelência</h3>
            <p>Acompanhamos o processo do início ao fim com perfeição.</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="services">
        <div className="container">
          <div className="section-header">
            <h2>Como Trabalhamos</h2>
            <p>Um processo transparente e eficiente para garantir o melhor resultado.</p>
          </div>
          <div className="services-grid">
            <div className="service-card glass">
              <div className="icon-box"><i data-feather="clipboard"></i></div>
              <h4>Avaliação</h4>
              <p>Analisamos seu contrato e encontramos a melhor forma de negociar.</p>
            </div>
            <div className="service-card glass">
              <div className="icon-box"><i data-feather="truck"></i></div>
              <h4>Análise do Carro</h4>
              <p>Verificamos o histórico do veículo e seu valor de mercado.</p>
            </div>
            <div className="service-card glass">
              <div className="icon-box"><i data-feather="file-text"></i></div>
              <h4>Proposta</h4>
              <p>Fazemos uma proposta baseada na sua realidade financeira.</p>
            </div>
            <div className="service-card glass">
              <div className="icon-box"><i data-feather="mail"></i></div>
              <h4>Envio de Documentos</h4>
              <p>Cuidamos de toda a burocracia documental com agilidade.</p>
            </div>
            <div className="service-card glass">
              <div className="icon-box"><i data-feather="edit-3"></i></div>
              <h4>Certificação</h4>
              <p>Agendamos a visita ao cartório para formalizar o contrato.</p>
            </div>
            <div className="service-card glass">
              <div className="icon-box"><i data-feather="key"></i></div>
              <h4>Sua Segurança</h4>
              <p>Protegemos seu veículo enquanto o banco tenta a apreensão.</p>
            </div>
            <div className="service-card glass">
              <div className="icon-box"><i data-feather="trending-down"></i></div>
              <h4>Negociação</h4>
              <p>Reduzimos sua dívida drasticamente em tempo recorde.</p>
            </div>
            <div className="service-card glass">
              <div className="icon-box"><i data-feather="check-circle"></i></div>
              <h4>Pagamento</h4>
              <p>Após o pagamento, o acordo é finalizado com total segurança.</p>
            </div>
          </div>
          <div className="cta-center">
            <a href="#contato" className="btn btn-large btn-accent">Quero me livrar das dívidas</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="about">
        <div className="container about-container">
          <div className="about-image">
            <div className="image-stack">
              <img src="/Impress-Sublimacao-1.png" alt="Licred Atendimento" className="img-1 glass" />
            </div>
          </div>
          <div className="about-content">
            <h2>Conheça um pouco <span>sobre nós</span></h2>
            <p>Desde 2007, a LICRED é especialista em acordos bancários, <em>ajudando clientes a negociar suas dívidas</em> de forma eficaz e conciliatória com escritórios de advocacia. Ao longo dos anos, acumulamos vasta experiência, proporcionando tranquilidade e segurança aos nossos clientes, com descontos que podem chegar até 70% nas negociações.</p>
            <br />
            <p>Com inúmeros acordos realizados, acompanhamos todo o processo desde a análise inicial até a conclusão, garantindo a baixa do gravame e a exclusão do nome nos órgãos de proteção ao crédito. Nossa missão é evitar que você perca seu bem, seja carro, moto ou caminhão, oferecendo soluções personalizadas para revisar contratos, reduzir parcelas e assegurar que seus direitos sejam respeitados.</p>
            <div className="about-stats" ref={countersRef}>
              <div className="stat elementor-counter">
                <div className="elementor-counter-title">Negociações Feitas</div>
                <div className="elementor-counter-number-wrapper">
                  <span className="elementor-counter-number-prefix">+</span>
                  <Counter target={2000} duration={2000} start={countersVisible} />
                </div>
              </div>
              <div className="stat elementor-counter">
                <div className="elementor-counter-title">De Satisfação</div>
                <div className="elementor-counter-number-wrapper">
                  <Counter target={100} duration={2000} start={countersVisible} suffix="%" />
                </div>
              </div>
            </div>
            <ul className="benefits-list">
              <li><i data-feather="check"></i> Experiência consolidada</li>
              <li><i data-feather="check"></i> Acompanhamento completo</li>
              <li><i data-feather="check"></i> Proteção de patrimônio</li>
              <li><i data-feather="check"></i> Atendimento personalizado</li>
            </ul>
            <a href="https://solucao.licred.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">Quero falar com um especialista</a>
          </div>
        </div>
      </section>

      {/* Indications Section */}
      <section id="indicacoes" className="indications">
        <div className="container">
          <div className="section-header">
            <h2>Indique e Ganhe</h2>
            <p>Indique um amigo e ganhe vantagens exclusivas ao ajudá-lo a sair das dividas.</p>
          </div>
          <div className="indications-grid glass">
            <div className="indication-card">
              <div className="indication-icon">
                <i data-feather="gift"></i>
              </div>
              <h4>Indique um Amigo</h4>
              <p>Compartilhe nossa serviços com quem precisa de ajuda financeira.</p>
            </div>
            <div className="indication-card">
              <div className="indication-icon">
                <i data-feather="users"></i>
              </div>
              <h4>Seu amigo economiza</h4>
              <p>Seu amigo também ganha descontos de até 70% em suas dividas.</p>
            </div>
            <div className="indication-card">
              <div className="indication-icon">
                <i data-feather="star"></i>
              </div>
              <h4>Você é recompensado</h4>
              <p>Ganhe beneficios exclusivos ao indicar clientes para nos.</p>
            </div>
          </div>
          <div className="cta-center">
            <a href="https://chat.whatsapp.com/D6C96ztiJ0jBXOphMAv42k?mode=gi_t" target="_blank" rel="noopener noreferrer" className="btn btn-large btn-warning">Quero Indicar um Amigo</a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="contact">
        <div className="container">
          <div className="contact-grid glass">
            <div className="contact-info">
              <h2>Atendimentos <span>Flash</span></h2>
              <p>Preencha os dados e entraremos em contato o mais rápido possível.</p>
              <div className="contact-details">
                <div className="detail-item">
                  <i data-feather="mail"></i>
                  <span>contato@licred.com</span>
                </div>
                <div className="detail-item">
                  <i data-feather="phone"></i>
                  <span>(19) 98168-2721</span>
                </div>
                <div className="social-links">
                  <a href="https://www.facebook.com/profile.php?id=61567041991518&mibextid=LQQJ4d" target="_blank" rel="noopener noreferrer"><i data-feather="facebook"></i></a>
                  <a href="https://www.instagram.com/licredsolution/" target="_blank" rel="noopener noreferrer"><i data-feather="instagram"></i></a>
                </div>
              </div>
            </div>
            <form className="contact-form" onSubmit={async (e) => {
              e.preventDefault();
              setIsSubmitting(true);
              setSubmitStatus(null);
              
              try {
                const response = await fetch('https://webhookn8n.ntwsaas.app.br/webhook/whatspagina', {
                  method: 'POST',
                  headers: {
                    'Content-Type': 'application/json',
                  },
                  body: JSON.stringify(formData),
                });
                
                if (response.ok) {
                  setSubmitStatus('success');
                  setFormData({ nome: '', whatsapp: '', mensagem: '' });
                } else {
                  setSubmitStatus('error');
                }
              } catch (error) {
                setSubmitStatus('error');
              } finally {
                setIsSubmitting(false);
              }
            }}>
              <div className="form-group">
                <input 
                  type="text" 
                  placeholder="Seu Nome" 
                  required 
                  value={formData.nome}
                  onChange={(e) => setFormData({...formData, nome: e.target.value})}
                />
              </div>
              <div className="form-group">
                <input 
                  type="tel" 
                  placeholder="Seu WhatsApp" 
                  required 
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                />
              </div>
              <div className="form-group">
                <textarea 
                  placeholder="Como podemos te ajudar?" 
                  rows="4"
                  value={formData.mensagem}
                  onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-full" disabled={isSubmitting}>
                {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
              </button>
              {submitStatus === 'success' && <p style={{ color: 'var(--clr-primary)', marginTop: '1rem', textAlign: 'center' }}>Mensagem enviada com sucesso!</p>}
              {submitStatus === 'error' && <p style={{ color: 'red', marginTop: '1rem', textAlign: 'center' }}>Ocorreu um erro ao enviar. Tente novamente.</p>}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container footer-container">
          <div className="footer-logo">
            <span className="logo-text">LICRED</span>
            <p>&copy; 2026 Licred Advice Solution. Todos os direitos reservados.</p>
          </div>
          <div className="footer-links">
            <a href="#">Privacidade</a>
            <a href="#">Termos de Uso</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
