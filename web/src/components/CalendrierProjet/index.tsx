import React, {
  Children,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import styles from "./CalendrierProjet.module.css";

const JOURS = ["lundi", "mardi", "mercredi", "jeudi", "vendredi"];

const PremierLundi = createContext("");

/** Calendrier du projet : une semaine par sprint. Seul premierLundi (AAAA-MM-JJ) change d'une année à l'autre. */
export default function CalendrierProjet({
  premierLundi,
  children,
}: {
  premierLundi: string;
  children: ReactNode;
}) {
  return (
    <PremierLundi.Provider value={premierLundi}>
      <div className={styles.calendrier}>
        <div className={styles.entete} aria-hidden="true">
          {JOURS.map((nom) => (
            <span key={nom}>{nom}</span>
          ))}
        </div>
        {children}
      </div>
    </PremierLundi.Provider>
  );
}

/** Ce qui a lieu un jour précis d'un sprint. C'est Sprint qui le place dans la bonne case. */
export function Jour({ children }: { nom: string; children: ReactNode }) {
  return <div className={styles.carte}>{children}</div>;
}

/** Semaine d'un sprint. Tout ce qui n'est pas dans un Jour s'étend sur la semaine entière. */
export function Sprint({
  numero,
  titre,
  children,
}: {
  numero: number;
  titre: string;
  children?: ReactNode;
}) {
  const premierLundi = useContext(PremierLundi);
  // Connu seulement dans le navigateur : la page est générée d'avance
  const [aujourdhui, setAujourdhui] = useState("");
  useEffect(() => setAujourdhui(dateIso(new Date())), []);

  const elements = Children.toArray(children).filter(
    (element): element is ReactElement<{ nom?: string }> =>
      isValidElement(element)
  );
  const jours = elements.filter((element) => element.type === Jour);
  const semaine = elements.filter((element) => element.type !== Jour);

  const inconnu = jours.find((jour) => !JOURS.includes(jour.props.nom));
  if (inconnu) {
    throw new Error(`Sprint ${numero} : jour inconnu « ${inconnu.props.nom} »`);
  }

  const dates = JOURS.map((_, index) => {
    // L'heure évite que la date soit lue en UTC, donc la veille ici
    const date = new Date(`${premierLundi}T00:00`);
    date.setDate(date.getDate() + numero * 7 + index);
    return date;
  });

  return (
    <section className={styles.sprint}>
      <header className={styles.titre}>
        <h2>Sprint {numero}</h2>
        <p>{titre}</p>
        <p className={styles.dates}>
          Semaine du {quantieme(dates[0])} {mois(dates[0])}
        </p>
      </header>
      {JOURS.map((nom, index) => {
        const iso = dateIso(dates[index]);
        return (
          <div key={nom} className={styles.jour}>
            <time
              dateTime={iso}
              aria-current={iso === aujourdhui ? "date" : undefined}
            >
              <span className={styles.nomJour}>{nom} </span>
              {quantieme(dates[index])}
              <span className={styles.mois}> {mois(dates[index])}</span>
            </time>
            {jours.filter((jour) => jour.props.nom === nom)}
          </div>
        );
      })}
      {semaine.length > 0 && (
        <div className={`${styles.carte} ${styles.semaine}`}>{semaine}</div>
      )}
    </section>
  );
}

function quantieme(date: Date): string {
  return date.getDate() === 1 ? "1er" : String(date.getDate());
}

function mois(date: Date): string {
  return date.toLocaleDateString("fr-CA", { month: "long" });
}

/** Date locale au format AAAA-MM-JJ (toISOString donnerait la date UTC, déjà celle du lendemain en soirée) */
function dateIso(date: Date): string {
  return date.toLocaleDateString("sv-SE");
}
