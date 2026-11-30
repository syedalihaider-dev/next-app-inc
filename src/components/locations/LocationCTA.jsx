import MyButton from '@/components/layout/MyButton';
import styles from './LocationCTA.module.css';
import reveal from './Reveal.module.css';

const LocationCTA = ({ city }) => (
    <section className={styles.cta}>
        <div className="container">
            <div className={`${styles.inner} ${reveal.reveal}`}>
                <p className={styles.label}>Mobile App Development &middot; {city}</p>
                <h2 className={styles.title}>
                    Start a <span>Project?</span>
                </h2>
                <div className={styles.actions}>
                    <MyButton text="Get Started" className="btn_white" />
                    <MyButton text="Live Chat" className="chat btn_white" />
                </div>
            </div>
        </div>
    </section>
);

export default LocationCTA;
