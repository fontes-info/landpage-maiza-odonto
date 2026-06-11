import Image from 'next/image';
import Nav from './components/Nav';
import { NAV_LINKS } from './data';
import AnimationsProvider from './components/AnimationsProvider';

const WHATSAPP_URL =
  'https://wa.me/5599981279660?text=Ol%C3%A1%2C%20gostaria%20de%20entrar%20em%20contato!';
const WHATSAPP_SCHEDULE_URL =
  'https://wa.me/5599981279660?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta!';

const HIGHLIGHTS = [
  {
    title: 'Monitora de Bioquímica',
    text: 'Atuação acadêmica com base científica sólida na área odontológica.',
  },
  {
    title: 'Publicações Científicas',
    text: 'Coautora em estudos e pesquisas na área de odontologia.',
  },
  {
    title: 'Odontologia Estética',
    text: 'Especialização em técnicas modernas de restauração e embelezamento.',
  },
  {
    title: 'Atendimento Humanizado',
    text: 'Empatia e cuidado como pilares do relacionamento com cada paciente.',
  },
];

const SPECIALTIES = [
  {
    badge: 'Especialização',
    icon: '🦷',
    title: 'Resina Composta',
    description:
      'Técnicas avançadas de restauração com resina composta para reabilitar função e estética dos dentes, incluindo restaurações anteriores e posteriores de alta qualidade e manejo de sensibilidade pós-operatória.',
  },
  {
    badge: 'Certificação',
    icon: '✨',
    title: 'Lentes de Resina Alto Padrão',
    description:
      'Técnica estética para transformar sorrisos com resultados naturais e harmoniosos, com mínimo desgaste dental, alta durabilidade e excelência nos acabamentos finais.',
  },
  {
    badge: 'Especialidade',
    icon: '⭐',
    title: 'Odontologia Restauradora & Estética',
    description:
      'Tratamentos restauradores e estéticos para reabilitar e embelezar o sorriso, com foco em clareamento dental, facetas cerâmicas e implantes dentários de alta performance.',
  },
];

export default function Home() {
  return (
    <>
      <Nav />
      <AnimationsProvider />

      {/* ─── HERO ──────────────────────────────────────────────────── */}
      <section
        id='home'
        className='min-h-svh grid grid-cols-1 md:grid-cols-2 overflow-hidden bg-[#f7f4f0]'
      >
        {/* Left — text content */}
        <div className='anim-hero flex flex-col justify-center px-6 md:px-[8vw] pt-32 md:pt-40 pb-20 md:pb-24 relative z-10'>
          {/* Eyebrow */}
          <span className='inline-flex items-center gap-3 text-[#c9a86c] text-[0.72rem] font-medium tracking-[0.18em] uppercase mb-6'>
            <span className='block w-8 h-px bg-[#c9a86c] flex-shrink-0' />
            Cirurgiã-Dentista · Codó, MA
          </span>

          {/* Title */}
          <h1 className='font-display text-[clamp(3rem,5vw,5.5rem)] font-light leading-[1.08] tracking-[-0.01em] text-[#2b2b2b] mb-2'>
            <em className='italic text-[#c9a86c]'>Maiza</em>
            <strong className='block font-semibold'>Dias Oliveira</strong>
          </h1>

          <p className='text-[0.78rem] tracking-[0.14em] uppercase text-[#6b6560] mb-10'>
            CRO-MA: 9677
          </p>

          {/* Tagline */}
          <p className='font-display text-[1.22rem] font-light italic text-[#6b6560] leading-relaxed max-w-sm mb-12 border-l-2 border-[#c9a86c] pl-5'>
            Transformando sorrisos
            <br />
            com excelência e cuidado.
          </p>

          {/* CTAs */}
          <div className='flex gap-4 items-center flex-wrap'>
            <a
              href={WHATSAPP_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2 bg-[#c9a86c] hover:bg-[#7b1d3a] text-white text-[0.86rem] font-medium tracking-[0.06em] px-8 py-[0.9rem] rounded-full shadow-[0_4px_20px_rgba(201,168,108,0.35)] hover:shadow-[0_8px_28px_rgba(123,29,58,0.35)] hover:-translate-y-0.5 transition-all duration-300'
            >
              📅 Agendar Consulta
            </a>
            <a
              href='#sobre'
              className='inline-flex items-center gap-2 text-[0.84rem] font-medium text-[#2b2b2b] hover:text-[#c9a86c] transition-colors'
            >
              Conhecer mais →
            </a>
          </div>

          {/* Stat badges */}
          <div className='flex items-center gap-2 mt-14 flex-wrap'>
            <div className='flex flex-col gap-1'>
              <span className='font-display text-[2rem] font-semibold leading-none text-[#2b2b2b]'>
                3+
              </span>
              <span className='text-[0.7rem] tracking-[0.1em] uppercase text-[#6b6560]'>
                Anos de prática
              </span>
            </div>
            <div className='w-px h-10 bg-black/10 mx-3 self-stretch' />
            <div className='flex flex-col gap-1'>
              <span className='font-display text-[2rem] font-semibold leading-none text-[#2b2b2b]'>
                100%
              </span>
              <span className='text-[0.7rem] tracking-[0.1em] uppercase text-[#6b6560]'>
                Dedicação
              </span>
            </div>
            <div className='w-px h-10 bg-black/10 mx-3 self-stretch' />
            <div className='flex flex-col gap-1'>
              <span className='font-display text-[2rem] font-semibold leading-none text-[#2b2b2b]'>
                ∞
              </span>
              <span className='text-[0.7rem] tracking-[0.1em] uppercase text-[#6b6560]'>
                Sorrisos cuidados
              </span>
            </div>
          </div>
        </div>

        {/* Right — image panel */}
        <div className='relative bg-[#ede8e0] overflow-hidden order-first md:order-last h-[55vw] max-h-[400px] md:h-auto md:max-h-none'>
          {/* Gradient overlay */}
          <div
            className='absolute inset-0 z-10 pointer-events-none'
            style={{
              background:
                'linear-gradient(160deg, rgba(226,201,154,0.35) 0%, transparent 55%)',
            }}
          />
          {/* Arch decoration */}
          <div className='hero-arch' />
          {/* Profile image */}
          <div className='absolute inset-0 flex items-end justify-center z-20'>
            <Image
              src='/profile.webp'
              alt='Dra. Maiza Dias Oliveira – Cirurgiã-Dentista em Codó, MA'
              width={440}
              height={600}
              className='w-[78%] max-w-[440px] object-contain object-top'
              style={{ height: 'auto' }}
              priority
              loading='eager'
            />
          </div>
          {/* Floating card (desktop only) */}
          <div
            className='hidden md:block absolute top-1/2 -translate-y-1/2 left-10 z-30 bg-white rounded-2xl p-4 shadow-[0_12px_40px_rgba(0,0,0,0.10)] min-w-[180px]'
            style={{ animation: 'float 5s ease-in-out infinite' }}
          >
            <div className='text-xl mb-1'>✨</div>
            <div className='text-[0.78rem] font-medium text-[#2b2b2b] leading-[1.4]'>
              <strong className='block font-display text-base font-semibold text-[#c9a86c] mb-0.5'>
                Odontologia Estética
              </strong>
              Lentes de Resina
              <br />& Restaurações
            </div>
          </div>
        </div>
      </section>

      {/* ─── SOBRE ─────────────────────────────────────────────────── */}
      <section id='sobre' className='bg-white py-28 px-6 md:px-[8vw]'>
        <div className='max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center'>
          {/* Image column */}
          <div className='anim-sobre-photo relative max-w-[400px] mx-auto md:mx-0'>
            {/* Decorative accent */}
            <div className='absolute -top-6 -left-6 w-[48%] aspect-square border-2 border-[#e2c99a] rounded-2xl z-0' />
            {/* Image frame */}
            <div className='relative z-10 rounded-2xl overflow-hidden aspect-[3/4]'>
              <Image
                src='/profile.webp'
                alt='Dra. Maiza Dias Oliveira'
                fill
                sizes='(max-width: 768px) 90vw, 400px'
                className='object-cover object-top'
                loading='eager'
              />
            </div>
            {/* Pill 1 — bottom left */}
            <div className='absolute bottom-6 -left-8 bg-white rounded-2xl px-3 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.10)] flex items-center gap-2 z-30'>
              <span className='text-xl'>🎓</span>
              <div className='text-[0.74rem] font-medium text-[#2b2b2b] leading-[1.3]'>
                <strong className='block text-[0.82rem] text-[#5b7b6f]'>
                  ISEC · 2023
                </strong>
                Formação em Odontologia
              </div>
            </div>
            {/* Pill 2 — top right */}
            <div className='absolute top-6 -right-8 bg-white rounded-2xl px-3 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.10)] flex items-center gap-2 z-30'>
              <span className='text-xl'>🔬</span>
              <div className='text-[0.74rem] font-medium text-[#2b2b2b] leading-[1.3]'>
                <strong className='block text-[0.82rem] text-[#7b1d3a]'>
                  Coautora Científica
                </strong>
                Publicações na área
              </div>
            </div>
          </div>

          {/* Text column */}
          <div className='anim-sobre-text'>
            <span className='inline-flex items-center gap-3 text-[#c9a86c] text-[0.7rem] font-medium tracking-[0.18em] uppercase mb-5'>
              <span className='block w-6 h-px bg-[#c9a86c] flex-shrink-0' />
              Sobre mim
            </span>

            <h2 className='font-display text-[clamp(2.2rem,4vw,3.6rem)] font-light leading-[1.15] text-[#2b2b2b] mb-4'>
              Cuidado que vai
              <br />
              <em className='italic text-[#c9a86c]'>além do sorriso</em>
            </h2>

            <p className='text-[#6b6560] leading-[1.8] mb-5'>
              Maiza Dias Oliveira é uma Cirurgiã-Dentista formada pelo Instituto
              Superior de Educação de Caxias (ISEC), com conclusão do curso em
              agosto de 2023. A jovem profissional combina conhecimentos em
              odontologia estética, restauradora e preventiva com dedicação,
              empatia e comprometimento com o bem-estar de cada paciente.
            </p>

            <p className='text-[#6b6560] leading-[1.8] mb-10'>
              Com foco na excelência, transforma sorrisos e eleva a autoestima
              de quem a procura. Monitora de Bioquímica para Odontologia e
              coautora em publicações científicas na área, une ciência e arte
              para oferecer tratamentos de alto padrão.
            </p>

            <div className='grid grid-cols-2 gap-4'>
              {HIGHLIGHTS.map((h) => (
                <div
                  key={h.title}
                  className='bg-[#f7f4f0] rounded-2xl p-5 border-t-4 border-[#c9a86c]'
                >
                  <strong className='block text-[0.88rem] text-[#2b2b2b] mb-1.5'>
                    {h.title}
                  </strong>
                  <p className='text-[0.8rem] text-[#6b6560] leading-[1.5]'>
                    {h.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── ESPECIALIDADES ────────────────────────────────────────── */}
      <section
        id='especialidades'
        className='bg-[#f7f4f0] py-28 px-6 md:px-[8vw]'
      >
        <div className='max-w-6xl mx-auto'>
          {/* Header row */}
          <div className='flex justify-between items-end mb-16 gap-8 flex-wrap'>
            <div>
              <span className='inline-flex items-center gap-3 text-[#c9a86c] text-[0.7rem] font-medium tracking-[0.18em] uppercase mb-5'>
                <span className='block w-6 h-px bg-[#c9a86c] flex-shrink-0' />
                Especialidades & Certificações
              </span>
              <h2 className='font-display text-[clamp(2.2rem,4vw,3.6rem)] font-light leading-[1.15] text-[#2b2b2b]'>
                Técnica e arte
                <br />
                <em className='italic text-[#c9a86c]'>a seu serviço</em>
              </h2>
            </div>
            <p className='text-[#6b6560] leading-[1.75] max-w-xs'>
              Tratamentos personalizados para cada sorriso, com técnicas atuais
              e materiais de alta qualidade.
            </p>
          </div>

          {/* Cards */}
          <div className='grid md:grid-cols-3 gap-7'>
            {SPECIALTIES.map((s) => (
              <div
                key={s.title}
                className='esp-card bg-white rounded-2xl p-10 cursor-default'
              >
                <span className='absolute top-6 right-6 text-[0.62rem] font-semibold tracking-[0.1em] uppercase text-[#7b1d3a] bg-[#7b1d3a]/10 px-3 py-1.5 rounded-full'>
                  {s.badge}
                </span>
                <div className='w-14 h-14 rounded-xl bg-[#f7f4f0] flex items-center justify-center text-2xl mb-6'>
                  {s.icon}
                </div>
                <h3 className='font-display text-[1.42rem] font-semibold text-[#2b2b2b] mb-3 leading-tight'>
                  {s.title}
                </h3>
                <p className='text-[0.87rem] text-[#6b6560] leading-[1.7]'>
                  {s.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── RESULTADOS / GALERIA ──────────────────────────────────── */}
      <section id='resultados' className='bg-[#2b2b2b] py-28 px-6 md:px-[8vw]'>
        <div className='max-w-6xl mx-auto'>
          <span className='inline-flex items-center gap-3 text-[#e2c99a] text-[0.7rem] font-medium tracking-[0.18em] uppercase mb-5'>
            <span className='block w-6 h-px bg-[#e2c99a] flex-shrink-0' />
            Galeria de Casos
          </span>
          <h2 className='font-display text-[clamp(2.2rem,4vw,3.6rem)] font-light leading-[1.15] text-[#f7f4f0] mb-4'>
            Resultados que
            <br />
            <em className='italic text-[#c9a86c]'>falam por si</em>
          </h2>
          <p className='text-[#f7f4f0]/60 leading-[1.75] max-w-lg mb-14'>
            Cada sorriso é único. Cada transformação, uma história de cuidado e
            dedicação.
          </p>

          <div className='grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5'>
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className='rounded-2xl overflow-hidden relative bg-white/5 border border-white/[0.08] aspect-[3/4] flex flex-col items-center justify-center gap-3 p-8 text-center'
              >
                <span className='text-4xl opacity-30'>📸</span>
                <p className='text-[0.74rem] text-[#f7f4f0]/40 leading-[1.5]'>
                  Antes &amp; Depois
                  <br />
                  <small>Em breve</small>
                </p>
              </div>
            ))}
          </div>

          <p className='mt-10 text-center text-[0.84rem] text-[#f7f4f0]/45 italic'>
            Fotos de casos reais em breve — consulte resultados diretamente na
            clínica.
          </p>
        </div>
      </section>

      {/* ─── CONTATO ───────────────────────────────────────────────── */}
      <section id='contato' className='bg-white py-28 px-6 md:px-[8vw]'>
        <div className='max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center'>
          {/* Left */}
          <div>
            <span className='inline-flex items-center gap-3 text-[#c9a86c] text-[0.7rem] font-medium tracking-[0.18em] uppercase mb-5'>
              <span className='block w-6 h-px bg-[#c9a86c] flex-shrink-0' />
              Contato
            </span>
            <h2 className='font-display text-[clamp(2rem,3.5vw,3rem)] font-light leading-[1.2] text-[#2b2b2b] mb-7'>
              Seu sorriso merece
              <br />
              <em className='italic text-[#c9a86c]'>atenção especial</em>
            </h2>
            <p className='text-[#6b6560] leading-[1.75] mb-11'>
              Agende sua consulta e dê o primeiro passo para o sorriso que você
              sempre quis. Atendimento humanizado em Codó, MA.
            </p>

            <div className='anim-contact-items flex flex-col gap-4'>
              <a
                href={WHATSAPP_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='flex items-center gap-5 px-6 py-5 bg-[#f7f4f0] rounded-2xl text-inherit no-underline transition-all duration-[250ms] hover:translate-x-1.5 hover:shadow-[0_6px_24px_rgba(0,0,0,0.07)]'
              >
                <div className='w-11 h-11 rounded-xl bg-[#c9a86c] flex items-center justify-center text-lg text-white flex-shrink-0'>
                  💬
                </div>
                <div>
                  <strong className='block text-[0.78rem] font-medium tracking-[0.1em] uppercase text-[#6b6560] mb-0.5'>
                    WhatsApp
                  </strong>
                  <span className='text-[0.96rem] text-[#2b2b2b]'>
                    (99) 98127-9660
                  </span>
                </div>
              </a>

              <a
                href='mailto:odontizadias@gmail.com'
                className='flex items-center gap-5 px-6 py-5 bg-[#f7f4f0] rounded-2xl text-inherit no-underline transition-all duration-[250ms] hover:translate-x-1.5 hover:shadow-[0_6px_24px_rgba(0,0,0,0.07)]'
              >
                <div className='w-11 h-11 rounded-xl bg-[#c9a86c] flex items-center justify-center text-lg text-white flex-shrink-0'>
                  ✉️
                </div>
                <div>
                  <strong className='block text-[0.78rem] font-medium tracking-[0.1em] uppercase text-[#6b6560] mb-0.5'>
                    E-mail
                  </strong>
                  <span className='text-[0.96rem] text-[#2b2b2b]'>
                    odontizadias@gmail.com
                  </span>
                </div>
              </a>

              <div className='flex items-center gap-5 px-6 py-5 bg-[#f7f4f0] rounded-2xl'>
                <div className='w-11 h-11 rounded-xl bg-[#c9a86c] flex items-center justify-center text-lg text-white flex-shrink-0'>
                  📍
                </div>
                <div>
                  <strong className='block text-[0.78rem] font-medium tracking-[0.1em] uppercase text-[#6b6560] mb-0.5'>
                    Endereço
                  </strong>
                  <span className='text-[0.96rem] text-[#2b2b2b]'>
                    Codó, Maranhão · Brasil
                  </span>
                </div>
              </div>
            </div>

            <a
              href={WHATSAPP_SCHEDULE_URL}
              target='_blank'
              rel='noopener noreferrer'
              className='mt-10 inline-flex items-center gap-2 bg-[#c9a86c] hover:bg-[#7b1d3a] text-white text-[0.9rem] font-medium px-9 py-4 rounded-full shadow-[0_4px_20px_rgba(201,168,108,0.4)] hover:shadow-[0_8px_30px_rgba(123,29,58,0.35)] hover:-translate-y-0.5 transition-all duration-300 no-underline'
            >
              📅 Agendar minha consulta
            </a>
          </div>

          {/* Right — map visual */}
          <div>
            <div className='bg-[#f7f4f0] rounded-2xl p-10 text-center relative overflow-hidden'>
              {/* Decorative glow */}
              <div
                className='absolute -top-16 -right-16 w-56 h-56 rounded-full pointer-events-none'
                style={{
                  background:
                    'radial-gradient(circle, rgba(226,201,154,0.45), transparent 70%)',
                }}
              />
              <div
                className='text-5xl mb-4'
                style={{
                  animation: 'pin-bounce 0.8s ease-in-out infinite alternate',
                }}
              >
                📍
              </div>
              <div className='font-display text-[2.2rem] font-semibold text-[#2b2b2b] mb-1'>
                Codó
              </div>
              <div className='text-[0.8rem] tracking-[0.14em] uppercase text-[#6b6560] mb-8'>
                Maranhão · Brasil
              </div>
              <div className='grid grid-cols-2 gap-3 text-left'>
                <div className='bg-white rounded-xl p-4'>
                  <div className='text-[0.72rem] font-medium tracking-[0.1em] uppercase text-[#6b6560] mb-1'>
                    Seg – Sex
                  </div>
                  <div className='text-[0.9rem] text-[#2b2b2b] font-medium'>
                    A confirmar
                  </div>
                </div>
                <div className='bg-white rounded-xl p-4'>
                  <div className='text-[0.72rem] font-medium tracking-[0.1em] uppercase text-[#6b6560] mb-1'>
                    Sábado
                  </div>
                  <div className='text-[0.9rem] text-[#2b2b2b] font-medium'>
                    A confirmar
                  </div>
                </div>
                <div className='col-span-2 bg-[rgba(201,168,108,0.12)] border border-dashed border-[#e2c99a] rounded-xl p-4'>
                  <div className='text-[0.72rem] font-medium tracking-[0.1em] uppercase text-[#6b6560] mb-1'>
                    Horários
                  </div>
                  <div className='text-[0.9rem] text-[#c9a86c] font-medium'>
                    Consulte via WhatsApp
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ────────────────────────────────────────────────── */}
      <footer className='bg-[#2b2b2b] text-[#f7f4f0]/60 px-6 md:px-[8vw] pt-14 pb-10'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid md:grid-cols-[1.6fr_1fr_1fr] gap-16 pb-12 border-b border-white/[0.08]'>
            {/* Brand */}
            <div>
              <div className='font-display text-2xl font-semibold text-[#f7f4f0] tracking-[0.05em] mb-3'>
                Maiza <span className='text-[#c9a86c]'>Dias</span>
              </div>
              <p className='text-[0.84rem] leading-[1.7] max-w-[260px]'>
                Cirurgiã-Dentista com foco em odontologia estética e
                restauradora. Transformando sorrisos com cuidado, técnica e
                humanidade em Codó, Maranhão.
              </p>
              <div className='text-[0.72rem] tracking-[0.12em] uppercase text-[#c9a86c] mt-4'>
                CRO-MA: 9677
              </div>
              <div className='flex gap-3 mt-6'>
                {[
                  { href: '#', label: 'Instagram', icon: '📷' },
                  {
                    href: 'https://wa.me/5599981279660',
                    label: 'WhatsApp',
                    icon: '💬',
                  },
                  {
                    href: 'mailto:odontizadias@gmail.com',
                    label: 'E-mail',
                    icon: '✉️',
                  },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      s.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className='w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#f7f4f0]/60 hover:border-[#c9a86c] hover:text-[#c9a86c] hover:bg-[rgba(201,168,108,0.1)] transition-all no-underline'
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className='text-[0.74rem] font-medium tracking-[0.14em] uppercase text-[#f7f4f0] mb-5'>
                Navegação
              </h4>
              <ul className='list-none flex flex-col gap-2.5'>
                {NAV_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className='text-[0.86rem] text-[#f7f4f0]/55 hover:text-[#c9a86c] no-underline transition-colors'
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specialties */}
            <div>
              <h4 className='text-[0.74rem] font-medium tracking-[0.14em] uppercase text-[#f7f4f0] mb-5'>
                Especialidades
              </h4>
              <ul className='list-none flex flex-col gap-2.5'>
                {[
                  'Resina Composta',
                  'Lentes de Resina',
                  'Odontologia Estética',
                  'Clareamento Dental',
                  'Facetas Cerâmicas',
                ].map((s) => (
                  <li key={s}>
                    <a
                      href='#especialidades'
                      className='text-[0.86rem] text-[#f7f4f0]/55 hover:text-[#c9a86c] no-underline transition-colors'
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className='flex justify-between items-center pt-7 text-[0.78rem] flex-wrap gap-4'>
            <span>
              Maiza Dias Oliveira · © 2024 · Todos os direitos reservados.
            </span>
            <span>
              Cirurgiã-Dentista ·{' '}
              <a
                href='mailto:odontizadias@gmail.com'
                className='text-[#c9a86c] no-underline'
              >
                odontizadias@gmail.com
              </a>
            </span>
          </div>
        </div>
      </footer>

      {/* ─── WHATSAPP FLOAT ────────────────────────────────────────── */}
      <a
        href={WHATSAPP_URL}
        target='_blank'
        rel='noopener noreferrer'
        aria-label='WhatsApp'
        className='fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-2xl shadow-[0_6px_24px_rgba(37,211,102,0.45)] hover:scale-110 hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(37,211,102,0.55)] transition-all duration-300'
      >
        💬
      </a>
    </>
  );
}
