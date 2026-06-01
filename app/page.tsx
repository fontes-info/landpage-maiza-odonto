import Image from 'next/image';
import Nav from './components/Nav';
import { NAV_LINKS } from './data';
import AnimationsProvider from './components/AnimationsProvider';

function ToothIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 24 24'
      stroke='currentColor'
    >
      <title>tooth-outline</title>
      <path d='M7,2C4,2 2,5 2,8C2,10.11 3,13 4,14C5,15 6,22 8,22C12.54,22 10,15 12,15C14,15 11.46,22 16,22C18,22 19,15 20,14C21,13 22,10.11 22,8C22,5 20,2 17,2C14,2 14,3 12,3C10,3 10,2 7,2M7,4C9,4 10,5 12,5C14,5 15,4 17,4C18.67,4 20,6 20,8C20,9.75 19.14,12.11 18.19,13.06C17.33,13.92 16.06,19.94 15.5,19.94C15.29,19.94 15,18.88 15,17.59C15,15.55 14.43,13 12,13C9.57,13 9,15.55 9,17.59C9,18.88 8.71,19.94 8.5,19.94C7.94,19.94 6.67,13.92 5.81,13.06C4.86,12.11 4,9.75 4,8C4,6 5.33,4 7,4Z' />
    </svg>
  );
}

const SPECIALTIES = [
  {
    badge: 'Especialização',
    title: 'Resina Composta',
    description:
      'Técnicas avançadas de restauração com resina composta para reabilitar função e estética dos dentes, incluindo o manejo de sensibilidade pós-operatória e restaurações anteriores e posteriores de alta qualidade.',
    icon: (
      <svg
        className='w-5 h-5 text-[#7B1D3A]'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        viewBox='0 0 24 30'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M8 2C5 2 2 5 2 9C2 14 5 17 8 18L9 26C9 27.2 10.3 28 12 28C13.7 28 15 27.2 15 26L16 18C19 17 22 14 22 9C22 5 19 2 16 2C14 2 13 4 12 4C11 4 10 2 8 2Z'
        />
      </svg>
    ),
  },
  {
    badge: 'Certificação',
    title: 'Imersão Lentes de Resina Alto Padrão',
    description:
      'Técnica de lentes de resina estética para transformar sorrisos com resultados naturais e harmoniosos, com mínimo desgaste dental, alta durabilidade e excelência nos acabamentos.',
    icon: (
      <svg
        className='w-5 h-5 text-[#C09040]'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        viewBox='0 0 24 24'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'
        />
      </svg>
    ),
  },
  {
    badge: 'Especialidade',
    title: 'Odontologia Restauradora & Estética',
    description:
      'Tratamentos restauradores e estéticos para reabilitar e embelezar o sorriso, com foco em clareamento, facetas cerâmicas e implantes dentários de alta performance.',
    icon: (
      <svg
        className='w-5 h-5 text-[#7B1D3A]'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.8'
        viewBox='0 0 24 24'
      >
        <path
          strokeLinecap='round'
          strokeLinejoin='round'
          d='M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z'
        />
      </svg>
    ),
  },
];

const WHATSAPP_URL =
  'https://wa.me/5599981279660?text=Ol%C3%A1%2C%20gostaria%20de%20entrar%20em%20contato!';

export default function Home() {
  return (
    <>
      <Nav />
      <AnimationsProvider />

      {/* ─── HERO ──────────────────────────────────────────────────── */}
      <section
        id='home'
        className='relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-16'
      >
        {/* Decorative background teeth */}
        <div
          className='absolute inset-0 pointer-events-none select-none'
          aria-hidden='true'
        >
          <ToothIcon className='absolute top-20 left-6 w-14 h-14 text-[#C09040] opacity-10 -rotate-12' />
          <ToothIcon className='absolute top-36 left-28 w-8 h-8 text-[#7B1D3A] opacity-10 rotate-6' />
          <ToothIcon className='absolute top-10 right-20 w-10 h-10 text-[#C09040] opacity-10 rotate-12' />
          <ToothIcon className='absolute top-52 right-6 w-16 h-16 text-[#7B1D3A] opacity-10 -rotate-6' />
          <ToothIcon className='absolute bottom-36 left-10 w-12 h-12 text-[#C09040] opacity-10 rotate-12' />
          <ToothIcon className='absolute bottom-20 right-28 w-10 h-10 text-[#7B1D3A] opacity-10 -rotate-12' />
          <ToothIcon className='absolute top-1/2 left-3 w-6 h-6 text-[#C09040] opacity-10 rotate-45' />
          <ToothIcon className='absolute top-1/3 right-3 w-8 h-8 text-[#C09040] opacity-10 -rotate-12' />
          <ToothIcon className='absolute bottom-1/3 left-1/4 w-5 h-5 text-[#7B1D3A] opacity-10 rotate-6' />
          <ToothIcon className='absolute top-1/4 right-1/4 w-6 h-6 text-[#C09040] opacity-10 -rotate-45' />
        </div>

        <div className='anim-hero relative z-10 flex flex-col items-center text-center px-6 py-20'>
          {/* Profile image with gold ring */}
          <div className='w-48 h-48 md:w-56 md:h-56 rounded-full p-1.5 bg-gradient-to-br from-[#C09040] via-[#D4B060] to-[#8B6820] shadow-2xl mb-8'>
            <div className='w-full h-full rounded-full overflow-hidden bg-gray-100'>
              <Image
                src='/profile.webp'
                alt='Dra. Maiza Dias Oliveira'
                width={224}
                height={224}
                className='w-full h-full object-cover'
                priority
                loading='eager'
              />
            </div>
          </div>

          {/* Name */}
          <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold text-[#7B1D3A] uppercase leading-tight tracking-wide'>
            MAIZA DIAS
            <br />
            OLIVEIRA
          </h1>

          <p className='mt-3 text-[#7B1D3A] text-xs md:text-sm font-semibold tracking-[0.25em] uppercase'>
            Cirurgiã-Dentista
          </p>
          <p className='text-gray-400 text-xs mt-0.5 tracking-widest'>
            CRO-MA: 9677
          </p>

          {/* CTA */}
          <a
            href={WHATSAPP_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='mt-7 inline-block px-8 py-3 bg-[#C09040] hover:bg-[#A07830] text-white rounded-full font-semibold text-sm md:text-base tracking-wide transition-colors shadow-lg'
          >
            AGENDAR CONSULTA
          </a>

          {/* Tagline */}
          <p className='mt-8 text-gray-400 text-lg md:text-xl font-light leading-relaxed'>
            Transformando Sorrisos
            <br />
            com Excelência e Cuidado
          </p>
        </div>
      </section>

      {/* ─── SOBRE ─────────────────────────────────────────────────── */}
      <section id='sobre' className='bg-[#7B1D3A] py-20 md:py-28'>
        <div className='max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center'>
          {/* Photo */}
          <div className='anim-sobre-photo flex justify-center'>
            <div className='w-64 h-72 md:w-72 md:h-80 rounded-2xl overflow-hidden shadow-2xl border-2 border-[#C09040]/30'>
              <Image
                src='/profile.webp'
                alt='Dra. Maiza Dias Oliveira'
                width={288}
                height={320}
                className='w-full h-full object-cover object-top'
                loading='eager'
              />
            </div>
          </div>

          {/* Text */}
          <div className='anim-sobre-text'>
            <h2 className='text-3xl md:text-4xl font-bold text-[#C09040] uppercase tracking-[0.2em] mb-6'>
              Sobre
            </h2>
            <p className='text-white/90 text-base md:text-lg leading-relaxed mb-4'>
              Maiza Dias Oliveira é uma Cirurgiã-Dentista formada pelo Instituto
              Superior de Educação de Caxias (ISEC), com conclusão do curso em
              agosto de 2023.
            </p>
            <p className='text-white/75 text-sm md:text-base leading-relaxed mb-10'>
              A jovem profissional combina conhecimentos em odontologia
              estética, restauradora e preventiva com dedicação, empatia e
              comprometimento com o bem-estar de cada paciente. Com foco na
              excelência, transforma sorrisos e eleva a autoestima de quem a
              procura. Monitora de Bioquímica para Odontologia e coautora em
              publicações científicas na área.
            </p>

            {/* Feature icons */}
            <div className='flex gap-8'>
              <div className='flex flex-col items-center gap-2'>
                <div className='w-12 h-12 rounded-full bg-white/10 border border-[#C09040]/40 flex items-center justify-center'>
                  <svg
                    className='w-6 h-6 text-[#C09040]'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    viewBox='0 0 24 24'
                  >
                    <circle cx='12' cy='12' r='10' />
                    <path strokeLinecap='round' d='M8 14s1.5 2 4 2 4-2 4-2' />
                    <circle cx='9' cy='9' r='1' fill='currentColor' />
                    <circle cx='15' cy='9' r='1' fill='currentColor' />
                  </svg>
                </div>
                <span className='text-white/60 text-xs tracking-wider'>
                  Smile
                </span>
              </div>

              <div className='flex flex-col items-center gap-2'>
                <div className='w-12 h-12 rounded-full bg-white/10 border border-[#C09040]/40 flex items-center justify-center'>
                  <svg
                    className='w-6 h-6 text-[#C09040]'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 20.364l-7.682-7.682a4.5 4.5 0 010-6.364z'
                    />
                  </svg>
                </div>
                <span className='text-white/60 text-xs tracking-wider'>
                  Cuidado
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ESPECIALIDADES ────────────────────────────────────────── */}
      <section id='especialidades' className='bg-white py-20 md:py-28'>
        <div className='max-w-5xl mx-auto px-6'>
          <h2 className='text-center text-2xl md:text-3xl font-bold text-[#7B1D3A] uppercase tracking-[0.15em] mb-14'>
            Especialidades e Certificações
          </h2>

          <div className='grid md:grid-cols-3 gap-6'>
            {SPECIALTIES.map((s) => (
              <div
                key={s.title}
                className='border border-[#7B1D3A]/15 rounded-2xl p-6 flex flex-col justify-between hover:shadow-lg hover:border-[#C09040]/40 transition-all'
              >
                <div>
                  <p className='text-[#C09040] text-xs font-semibold uppercase tracking-widest mb-1'>
                    {s.badge}
                  </p>
                  <h3 className='text-[#7B1D3A] font-bold text-base mb-3 leading-snug'>
                    {s.title}
                  </h3>
                  <p className='text-gray-500 text-sm leading-relaxed'>
                    {s.description}
                  </p>
                </div>
                <div className='mt-6 flex justify-end'>
                  <div className='w-10 h-10 rounded-full bg-[#7B1D3A]/8 flex items-center justify-center'>
                    {s.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── GALERIA DE CASOS ──────────────────────────────────────── */}
      <section id='resultados' className='bg-[#7B1D3A] py-20 md:py-28'>
        <div className='max-w-5xl mx-auto px-6'>
          <h2 className='text-center text-2xl md:text-3xl font-bold text-[#C09040] uppercase tracking-[0.15em] mb-14'>
            Galeria de Casos
          </h2>

          <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className='rounded-2xl overflow-hidden border border-[#C09040]/20 bg-white/5'
              >
                {/* Before */}
                <div className='relative h-28 bg-gradient-to-b from-amber-50 to-amber-100 flex items-center justify-center'>
                  <svg
                    className='w-10 h-10 text-amber-300/60'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='1.2'
                    viewBox='0 0 24 30'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M8 2C5 2 2 5 2 9C2 14 5 17 8 18L9 26C9 27.2 10.3 28 12 28C13.7 28 15 27.2 15 26L16 18C19 17 22 14 22 9C22 5 19 2 16 2C14 2 13 4 12 4C11 4 10 2 8 2Z'
                    />
                  </svg>
                  <span className='absolute bottom-1.5 left-2 bg-black/30 text-white text-[10px] font-medium px-1.5 py-0.5 rounded'>
                    antes
                  </span>
                </div>

                <div className='h-0.5 bg-[#C09040]/20' />

                {/* After */}
                <div className='relative h-28 bg-gradient-to-b from-white to-gray-50 flex items-center justify-center'>
                  <svg
                    className='w-10 h-10 text-[#7B1D3A]/20'
                    fill='currentColor'
                    viewBox='0 0 24 30'
                  >
                    <path d='M8 2C5 2 2 5 2 9C2 14 5 17 8 18L9 26C9 27.2 10.3 28 12 28C13.7 28 15 27.2 15 26L16 18C19 17 22 14 22 9C22 5 19 2 16 2C14 2 13 4 12 4C11 4 10 2 8 2Z' />
                  </svg>
                  <span className='absolute bottom-1.5 left-2 bg-black/30 text-white text-[10px] font-medium px-1.5 py-0.5 rounded'>
                    depois
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p className='text-center text-white/40 text-xs mt-8'>
            Fotos de casos reais em breve — consulte resultados na clínica.
          </p>
        </div>
      </section>

      {/* ─── CONTATO ───────────────────────────────────────────────── */}
      <section id='contato' className='bg-white py-20 md:py-28'>
        <div className='max-w-5xl mx-auto px-6'>
          <h2 className='text-center text-2xl md:text-3xl font-bold text-[#7B1D3A] uppercase tracking-[0.15em] mb-14'>
            Contato
          </h2>

          <div className='flex justify-center'>
            {/* Form */}
            {/*
           <div className='grid md:grid-cols-2 gap-12 items-start'> 
             <div className='bg-gray-50 rounded-2xl p-8'>
              <form
                action={`mailto:odontizadias@gmail.com`}
                method='post'
                encType='text/plain'
                className='flex flex-col gap-4'
              >
                <input
                  type='text'
                  name='nome'
                  placeholder='Nome'
                  required
                  className='border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-[#C09040] transition-colors'
                />
                <div className='grid grid-cols-2 gap-4'>
                  <input
                    type='email'
                    name='email'
                    placeholder='E-mail'
                    className='border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-[#C09040] transition-colors'
                  />
                  <input
                    type='tel'
                    name='telefone'
                    placeholder='Telefone'
                    className='border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-[#C09040] transition-colors'
                  />
                </div>
                <textarea
                  name='mensagem'
                  rows={4}
                  placeholder='Mensagem'
                  className='border border-gray-200 rounded-xl px-4 py-3 text-sm bg-white outline-none focus:border-[#C09040] transition-colors resize-none'
                />
                <button
                  type='submit'
                  className='bg-[#7B1D3A] hover:bg-[#5E1630] text-white rounded-xl py-3 font-semibold text-sm tracking-wide transition-colors'
                >
                  Enviar Mensagem
                </button>
              </form>
              <p className='text-center mt-4 text-gray-400 text-xs'>ou</p>
              <a
                href={WHATSAPP_URL}
                target='_blank'
                rel='noopener noreferrer'
                className='mt-3 flex items-center justify-center gap-2 border border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white rounded-xl py-3 font-semibold text-sm tracking-wide transition-colors'
              >
                <svg
                  className='w-5 h-5'
                  fill='currentColor'
                  viewBox='0 0 24 24'
                >
                  <path d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z' />
                </svg>
                Agendar pelo WhatsApp
              </a>
            </div> */}

            {/* Contact info */}
            <div className='flex flex-col gap-8 py-2'>
              <div className='flex items-start gap-4'>
                <div className='w-11 h-11 rounded-full bg-[#7B1D3A] flex items-center justify-center flex-shrink-0 shadow-md'>
                  <svg
                    className='w-5 h-5 text-white'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z'
                    />
                  </svg>
                </div>
                <div>
                  <p className='text-gray-400 text-xs mb-0.5'>
                    Telefone / WhatsApp
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target='_blank'
                    className='text-[#7B1D3A] font-semibold hover:text-[#C09040] transition-colors'
                  >
                    (99) 98127-9660
                  </a>
                </div>
              </div>

              <div className='flex items-start gap-4'>
                <div className='w-11 h-11 rounded-full bg-[#C09040] flex items-center justify-center flex-shrink-0 shadow-md'>
                  <svg
                    className='w-5 h-5 text-white'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z'
                    />
                  </svg>
                </div>
                <div>
                  <p className='text-gray-400 text-xs mb-0.5'>E-mail</p>
                  <a
                    href='mailto:odontizadias@gmail.com'
                    className='text-[#7B1D3A] font-semibold hover:text-[#C09040] transition-colors break-all'
                  >
                    odontizadias@gmail.com
                  </a>
                </div>
              </div>

              <div className='flex items-start gap-4'>
                <div className='w-11 h-11 rounded-full bg-[#7B1D3A] flex items-center justify-center flex-shrink-0 shadow-md'>
                  <svg
                    className='w-5 h-5 text-white'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z'
                    />
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      d='M15 11a3 3 0 11-6 0 3 3 0 016 0z'
                    />
                  </svg>
                </div>
                <div>
                  <p className='text-gray-400 text-xs mb-0.5'>Endereço</p>
                  <p className='text-[#7B1D3A] font-semibold leading-snug'>
                    Codó, MA, Brasil
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ────────────────────────────────────────────────── */}
      <footer className='bg-[#7B1D3A] py-10'>
        <div className='max-w-5xl mx-auto px-6'>
          {/* Nav links */}
          <div className='flex flex-wrap justify-center gap-x-8 gap-y-2 mb-8'>
            {NAV_LINKS.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className='text-white/60 hover:text-[#C09040] text-sm transition-colors'
              >
                {label}
              </a>
            ))}
          </div>

          {/* Social icons */}
          <div className='flex justify-center gap-3 mb-8'>
            {/* Instagram */}
            <a
              href='#'
              aria-label='Instagram'
              className='w-9 h-9 rounded-full bg-white/10 hover:bg-[#C09040] flex items-center justify-center transition-colors'
            >
              <svg
                className='w-4 h-4 text-white'
                fill='currentColor'
                viewBox='0 0 24 24'
              >
                <path d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' />
              </svg>
            </a>
            {/* Facebook */}
            <a
              href='#'
              aria-label='Facebook'
              className='w-9 h-9 rounded-full bg-white/10 hover:bg-[#C09040] flex items-center justify-center transition-colors'
            >
              <svg
                className='w-4 h-4 text-white'
                fill='currentColor'
                viewBox='0 0 24 24'
              >
                <path d='M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' />
              </svg>
            </a>
            {/* YouTube */}
            <a
              href='#'
              aria-label='YouTube'
              className='w-9 h-9 rounded-full bg-white/10 hover:bg-[#C09040] flex items-center justify-center transition-colors'
            >
              <svg
                className='w-4 h-4 text-white'
                fill='currentColor'
                viewBox='0 0 24 24'
              >
                <path d='M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' />
              </svg>
            </a>
            {/* LinkedIn */}
            <a
              href='#'
              aria-label='LinkedIn'
              className='w-9 h-9 rounded-full bg-white/10 hover:bg-[#C09040] flex items-center justify-center transition-colors'
            >
              <svg
                className='w-4 h-4 text-white'
                fill='currentColor'
                viewBox='0 0 24 24'
              >
                <path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
              </svg>
            </a>
          </div>

          <p className='text-center text-white/40 text-xs'>
            Maiza Dias Oliveira · © 2024 · Todos os direitos reservados. CRO-MA:
            9677
          </p>
        </div>
      </footer>
    </>
  );
}
