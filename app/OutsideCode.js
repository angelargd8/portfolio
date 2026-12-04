import { useRef, useState } from "react";
import Image from "next/image";

const photos = [
  { id: "img-1566", es: "Un pavo real azul de perfil.", en: "A blue peacock in profile." },
  { id: "img-1697", es: "Un felino camina por una franja de luz.", en: "A cat walks across a patch of light." },
  { id: "img-1706", es: "Un pavo real entre la hierba alta.", en: "A peacock in tall grass." },
  { id: "img-1812", es: "Un antílope de frente, con su sombra en la arena.", en: "An antelope facing the camera, its shadow on the sand." },
  { id: "img-1833", es: "Un mono sentado en una rama.", en: "A monkey sitting on a branch." },
  { id: "img-1889", es: "Un tigre descansa en el césped.", en: "A tiger resting on the grass." },
  { id: "img-2031", es: "Una serpiente clara enroscada sobre una rama.", en: "A pale snake coiled over a branch." },
  { id: "img-2052", es: "Un ave de cabeza blanca posada detrás de una roca.", en: "A white-headed bird perched behind a rock." },
  { id: "img-2063", es: "Un pavo real con la cola extendida detrás de él.", en: "A peacock with its tail trailing behind it." },
  { id: "img-2076", es: "Un grupo de pingüinos sobre las piedras.", en: "A group of penguins standing on stones." },
  { id: "img-2079", es: "Pingüinos reunidos junto a una pared de roca.", en: "Penguins gathered beside a rock wall." },
  { id: "img-5516", es: "Pequeñas piezas oscuras con detalles verdes entre hojas de helecho.", en: "Small dark objects with green details among fern fronds." },
  { id: "angela4", es: "Gotas de agua suspendidas sobre una superficie oscura.", en: "Water droplets suspended above a dark surface." },
  { id: "angela5", es: "Un arco de agua salpica un objeto iluminado.", en: "An arc of water splashes across a sunlit object." },
];

const anthology = "https://res.cloudinary.com/webuvg/image/upload/v1666799426/WEB/Servicios/Editorial%20universitaria/EbookUVG_Antologi%CC%81aDeObras_VF.pdf";

export default function OutsideCode({ language, t }) {
  const track = useRef(null);
  const [active, setActive] = useState(0);

  function showPhoto(index) {
    const next = Math.max(0, Math.min(index, photos.length - 1));
    const strip = track.current;
    strip.scrollTo({ left: strip.children[next].offsetLeft, behavior: "auto" });
  }

  function updateIndex() {
    const strip = track.current;
    const step = strip.children[1].offsetLeft;
    if (step) setActive(Math.min(photos.length - 1, Math.round(strip.scrollLeft / step)));
  }

  function handleKeys(event) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showPhoto(active + (event.key === "ArrowLeft" ? -1 : 1));
    }
  }

  return (
    <details className="outsideCode">
      <summary>{t.offscreen}</summary>
      <p>{t.interests}</p>
      <section className="photoGallery" aria-labelledby="photography-heading">
        <h3 id="photography-heading">{t.photography}</h3>
        <div className="photoTrack" ref={track} id="photo-track" tabIndex={0}
          role="region" aria-label={t.photography} onScroll={updateIndex} onKeyDown={handleKeys}>
          {photos.map(photo => (
            <figure key={photo.id} className="photoCard">
              <Image src={`/assets/photography/${photo.id}.webp`} alt={photo[language]}
                width={1440} height={1080} sizes="(max-width: 660px) 90vw, 50vw" />
            </figure>
          ))}
        </div>
        <div className="photoControls">
          <button type="button" aria-controls="photo-track" disabled={active === 0} onClick={() => showPhoto(active - 1)}>{t.previousPhoto}</button>
          <span aria-live="polite" aria-atomic="true">{active + 1} / {photos.length}</span>
          <button type="button" aria-controls="photo-track" disabled={active === photos.length - 1} onClick={() => showPhoto(active + 1)}>{t.nextPhoto}</button>
        </div>
      </section>
      <section className="publication" aria-labelledby="publications-heading">
        <h3 id="publications-heading">{t.publications}</h3>
        <a href={anthology} target="_blank" rel="noreferrer"><strong lang="es">Antología de Obras</strong> <small>PDF</small></a>
        <p>Editorial Universitaria - UVG · <time dateTime="2022-10-26">{t.anthologyDate}</time></p>
      </section>
    </details>
  );
}
