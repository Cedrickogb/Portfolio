import styles from '../musichopper.module.css';

/* Le fondu enchaîné dessiné comme un vumètre : le morceau en cours (lilas)
   descend pendant que le suivant (signal) monte. Purement décoratif. */

const BARS = 44;
const SEGMENTS = 18;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
// Petite variation déterministe, pour que le rendu serveur et client soit le même
const wiggle = (i: number) => 0.72 + 0.28 * Math.abs(Math.sin(i * 12.9898) * 0.5 + Math.sin(i * 3.7) * 0.5);

export default function CrossfadeBars() {
  return (
    <div className={styles.fade} aria-hidden="true">
      {Array.from({ length: BARS }, (_, i) => {
        const x = i / (BARS - 1);
        const a = clamp((0.78 - x) / 0.43); // morceau en cours : plein jusqu'à 35 %, éteint à 78 %
        const b = clamp((x - 0.3) / 0.43); // morceau suivant : monte de 30 % à 73 %
        const level = wiggle(i) * 0.95;
        const aSeg = Math.round(a * level * SEGMENTS * 0.85);
        const bSeg = Math.min(SEGMENTS - aSeg, Math.round(b * level * SEGMENTS * 0.85));
        return (
          <div key={i} className={styles.bar}>
            {Array.from({ length: SEGMENTS }, (_, s) => {
              const isA = s < aSeg;
              const isB = !isA && s < aSeg + bSeg;
              const color = isB ? '#FF8A1F' : '#B9A8FF';
              return (
                <span
                  key={s}
                  className={isA || isB ? styles.on : undefined}
                  style={{ ['--c' as string]: color, ['--d' as string]: `${-((i * 7 + s) % 13) / 10}s` }}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
