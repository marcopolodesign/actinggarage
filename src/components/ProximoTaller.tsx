import React from 'react';
import { useFormFlyout } from '../context/FormFlyoutContext';

/*
 * Próximo taller de Garage Workshops. Se muestra dentro de la ficha de Garage Workshops
 * en /cursos y en /pro. Para cambiar de taller, editar TALLER; pasada la fecha `hasta`
 * el bloque se oculta solo, así no queda publicado un taller que ya pasó.
 */
export const TALLER: {
  etiqueta: string;
  titulo: string;
  subtitulo?: string;
  imparte: string;
  rol: string;
  fecha: string;
  horario?: string;
  modalidad?: string;
  descripcion: string;
  temas?: string[];
  metodo?: string;
  bio?: string;
  premios?: string[];
  imagen: string;
  imagenesExtra?: { src: string; alt: string }[];
  youtubeId?: string;
  hasta: string;
} = {
  etiqueta: 'Master Class',
  titulo: 'Desde el guión',
  subtitulo: 'De lo escrito a lo interpretado',
  imparte: 'Javier Olivares',
  rol: 'Guionista, creador de series y productor ejecutivo de «El Ministerio del Tiempo»',
  fecha: '16 y 17 de enero',
  horario: 'De 9:00 a 14:00 h',
  modalidad: 'Presencial',
  descripcion:
    'Una masterclass para explorar la creación de historias y personajes, la evolución de la ficción y la relación entre quien escribe y quien interpreta.',
  temas: [
    'Creación de historias y personajes.',
    'Evolución de la ficción: del teatro al audiovisual.',
    'Transformación y fragmentación del lenguaje narrativo.',
    'La relación entre el guionista y el actor.',
    'Diferentes técnicas y estilos de ficción.',
  ],
  metodo: 'A través del análisis y de ejemplos audiovisuales que acompañarán cada concepto.',
  bio: 'Creador de series como Isabel, El Ministerio del Tiempo (junto a Pablo Olivares), Víctor Ros, Infidels y Ena, entre otras. Una trayectoria dedicada a la creación de historias y al desarrollo de la ficción televisiva.',
  premios: ['1 Premio Nacional de Televisión', '3 Premios Ondas', '5 Premios Iris', '1 Premio Platino'],
  imagen: '/content/workshops/desde-el-guion-1.jpg',
  imagenesExtra: [
    { src: '/content/workshops/desde-el-guion-2.jpg', alt: 'De lo escrito a lo interpretado: qué trabajaremos' },
    { src: '/content/workshops/desde-el-guion-3.jpg', alt: 'Sobre Javier Olivares' },
  ],
  // Último momento en que se muestra (hora de Barcelona).
  hasta: '2027-01-17T14:00:00+01:00',
};

export const tallerVigente = () => Date.now() < new Date(TALLER.hasta).getTime();

const ProximoTaller: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { openFlyout } = useFormFlyout();
  if (!tallerVigente()) return null;

  return (
    <div className={`text-left ${className}`}>
      <span className="text-tag-yellow text-[11px] uppercase tracking-widest font-druk block mb-4">
        Próximo taller · {TALLER.etiqueta}
      </span>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
        <img
          src={TALLER.imagen}
          alt={`${TALLER.titulo}, con ${TALLER.imparte}`}
          className="w-full h-auto block"
          loading="lazy"
        />

        <div className="flex flex-col">
          <h3
            className="font-druk text-white uppercase leading-none mb-3"
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
          >
            {TALLER.titulo}
          </h3>
          {TALLER.subtitulo && (
            <p className="text-white font-druk uppercase text-xl mb-2">{TALLER.subtitulo}</p>
          )}
          <p className="text-tag-yellow/80 font-garamond text-xl italic mb-6">
            Con {TALLER.imparte}, {TALLER.rol.charAt(0).toLowerCase() + TALLER.rol.slice(1)}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { label: 'Fecha', value: TALLER.fecha },
              ...(TALLER.horario ? [{ label: 'Horario', value: TALLER.horario }] : []),
              ...(TALLER.modalidad ? [{ label: 'Modalidad', value: TALLER.modalidad }] : []),
            ].map(({ label, value }) => (
              <div key={label} className="border border-white/10 px-4 py-2 flex flex-col">
                <span className="text-white/40 text-[11px] uppercase tracking-widest font-druk">{label}</span>
                <span className="text-white text-base font-druk">{value}</span>
              </div>
            ))}
          </div>

          <p className="text-white/70 font-garamond text-xl leading-relaxed mb-8">{TALLER.descripcion}</p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openFlyout('Garage Workshops');
            }}
            className="self-start px-8 py-3 bg-tag-yellow text-black font-bold text-lg uppercase transition-all duration-300 hover:bg-white"
          >
            QUIERO APUNTARME
          </button>
        </div>
      </div>

      {(TALLER.temas || TALLER.bio) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {TALLER.temas && (
            <div>
              <h4 className="font-druk text-white uppercase text-2xl mb-4">¿Qué trabajaremos?</h4>
              <ul className="space-y-2 mb-4">
                {TALLER.temas.map((t) => (
                  <li key={t} className="text-white/80 font-garamond text-xl leading-snug flex gap-3">
                    <span className="text-tag-yellow">*</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
              {TALLER.metodo && (
                <p className="text-white/60 font-garamond text-lg italic leading-relaxed">{TALLER.metodo}</p>
              )}
            </div>
          )}
          {TALLER.bio && (
            <div>
              <h4 className="font-druk text-white uppercase text-2xl mb-4">Sobre {TALLER.imparte.split(' ')[0]}</h4>
              <p className="text-white/70 font-garamond text-xl leading-relaxed mb-4">{TALLER.bio}</p>
              {TALLER.premios && (
                <ul className="space-y-1">
                  {TALLER.premios.map((pr) => (
                    <li key={pr} className="text-white/80 font-garamond text-lg flex gap-3">
                      <span className="text-tag-yellow">*</span>
                      <span>{pr}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      )}

      {TALLER.imagenesExtra && (
        <div className="grid grid-cols-2 gap-3 mt-10">
          {TALLER.imagenesExtra.map((img) => (
            <img key={img.src} src={img.src} alt={img.alt} className="w-full h-auto block" loading="lazy" />
          ))}
        </div>
      )}

      {TALLER.youtubeId && (
      <div className="relative w-full mt-8" style={{ paddingTop: '56.25%' }}>
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${TALLER.youtubeId}?rel=0`}
          title={TALLER.titulo}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
        </div>
      )}
    </div>
  );
};

export default ProximoTaller;
