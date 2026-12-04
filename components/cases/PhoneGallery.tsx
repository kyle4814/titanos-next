import type { CaseShot } from "@/lib/caseStudies";
import s from "./cases.module.css";

/** Phone-frame screenshot gallery: swipe row on phones, grid on desktop. The caption carries the alt text, so the image itself is decorative. */
export default function PhoneGallery({ shots, wide }: { shots: CaseShot[]; wide?: boolean }) {
  return (
    <ul className={wide ? `${s.gallery} ${s.galleryWide}` : s.gallery} aria-label="Screens from the working app" tabIndex={0}>
      {shots.map((sh) => (
        <li key={sh.src} className={wide ? `${s.shot} ${s.shotWide}` : s.shot}>
          <figure style={{ margin: 0 }} className={s.reveal}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sh.src} alt="" loading="lazy" decoding="async" width={wide ? 1100 : 780} height={wide ? 700 : 1688} className={wide ? `${s.phone} ${s.phoneWide}` : s.phone} />
            <figcaption className={s.caption}>{sh.alt}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
