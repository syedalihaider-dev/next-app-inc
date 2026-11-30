import styles from './LocationIntro.module.css';
import reveal from './Reveal.module.css';
import { glueDashes } from './typography';

const LocationIntro = ({ city, kicker, title, text }) => (
    <section className={styles.intro}>
        <div className="container">
            <div className={`row gy-4 align-items-end ${reveal.reveal}`}>
                <div className="col-lg-7">
                    <p className={styles.label}>{city} &mdash; Approach</p>
                    <h2 className={styles.title}>
                        <span className={styles.kicker}>{kicker}</span> {glueDashes(title)}
                    </h2>
                </div>
                <div className="col-lg-5">
                    <p className={styles.text}>{text}</p>
                </div>
            </div>
        </div>
    </section>
);

export default LocationIntro;
