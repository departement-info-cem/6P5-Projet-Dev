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

/** Dates de la période affichée */
const Dates = createContext<Date[]>([]);

/**
 * Calendrier du projet. Les périodes se suivent à partir de premierLundi (AAAA-MM-JJ), la seule date à changer d'une
 * année à l'autre.
 */
export default function CalendrierProjet({
  premierLundi,
  children,
}: {
  premierLundi: string;
  children: ReactNode;
}) {
  let joursPasses = 0;

  return (
    <div className={styles.calendrier}>
      <div className={styles.entete} aria-hidden="true">
        {JOURS.map((nom) => (
          <span key={nom}>{nom}</span>
        ))}
      </div>
      {elements<{ jours: number }>(children).map((periode) => {
        const dates = Array.from({ length: periode.props.jours }, () =>
          jourDeClasse(premierLundi, joursPasses++)
        );
        return (
          <Dates.Provider key={periode.key} value={dates}>
            {periode}
          </Dates.Provider>
        );
      })}
    </div>
  );
}

/**
 * Ce qui a lieu un jour précis. C'est Periode qui le place dans la bonne case. Si la période dure plus d'une semaine,
 * « dernier mercredi » désigne le deuxième mercredi.
 */
export function Jour({ children }: { nom: string; children: ReactNode }) {
  return <div className={styles.carte}>{children}</div>;
}

/** Sprint, ou autre suite de jours de classe. Ce qui n'est pas dans un Jour concerne la période entière. */
export function Periode({
  nom,
  titre,
  children,
}: {
  nom: string;
  jours: number;
  titre?: string;
  children?: ReactNode;
}) {
  const dates = useContext(Dates);
  // Connu seulement dans le navigateur : la page est générée d'avance
  const [aujourdhui, setAujourdhui] = useState("");
  useEffect(() => setAujourdhui(dateIso(new Date())), []);

  const contenu = elements<{ nom?: string }>(children);
  const jours = contenu.filter((element) => element.type === Jour);
  const periodeEntiere = contenu.filter((element) => element.type !== Jour);

  const cases = dates.map((date, index) => {
    const nomJour = JOURS[date.getDay() - 1];
    const cle = index < JOURS.length ? nomJour : `dernier ${nomJour}`;
    return {
      date,
      nomJour,
      evenements: jours.filter((jour) => jour.props.nom === cle),
    };
  });
  if (cases.flatMap((jour) => jour.evenements).length < jours.length) {
    throw new Error(`${nom} : un Jour n'est pas dans cette période`);
  }

  // La fin de semaine coupe la période en plusieurs rangées du calendrier
  const rangees: (typeof cases)[] = [];
  for (const jour of cases) {
    if (rangees.length === 0 || jour.nomJour === "lundi") rangees.push([]);
    rangees[rangees.length - 1].push(jour);
  }

  return (
    <section className={styles.periode}>
      {rangees.map((rangee, index) => (
        <div
          key={index}
          className={styles.rangee}
          style={{ gridColumn: `span ${rangee.length}` }}
        >
          {index === 0 ? (
            <header className={styles.titre}>
              <h2>{nom}</h2>
              {titre && <p>{titre}</p>}
              <p className={styles.dates}>
                {jourEtMois(dates[0])} au {jourEtMois(dates[dates.length - 1])}
              </p>
            </header>
          ) : (
            <div className={`${styles.titre} ${styles.suite}`} aria-hidden="true">
              {nom} (suite)
            </div>
          )}
          {rangee.map(({ date, nomJour, evenements }) => (
            <div key={nomJour} className={styles.jour}>
              <time
                dateTime={dateIso(date)}
                aria-current={dateIso(date) === aujourdhui ? "date" : undefined}
              >
                <span className={styles.nomJour}>{nomJour} </span>
                {jourEtMois(date)}
              </time>
              {evenements}
            </div>
          ))}
          {index === 0 && periodeEntiere.length > 0 && (
            <div className={`${styles.carte} ${styles.periodeEntiere}`}>
              {periodeEntiere}
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

/** Éléments contenus dans du MDX, sans les retours à la ligne qui les séparent */
function elements<Props>(children: ReactNode): ReactElement<Props>[] {
  return Children.toArray(children).filter(
    (element): element is ReactElement<Props> => isValidElement(element)
  );
}

/** Date du n-ième jour de classe (à partir de 0), sans compter les fins de semaine */
function jourDeClasse(premierLundi: string, n: number): Date {
  // L'heure évite que la date soit lue en UTC, donc la veille ici
  const date = new Date(`${premierLundi}T00:00`);
  date.setDate(date.getDate() + Math.floor(n / 5) * 7 + (n % 5));
  return date;
}

function jourEtMois(date: Date): string {
  const jour = date.getDate() === 1 ? "1er" : date.getDate();
  return `${jour} ${date.toLocaleDateString("fr-CA", { month: "long" })}`;
}

/** Date locale au format AAAA-MM-JJ (toISOString donnerait la date UTC, déjà celle du lendemain en soirée) */
function dateIso(date: Date): string {
  return date.toLocaleDateString("sv-SE");
}
