import Image from 'next/image';
import MyButton from '@/components/layout/MyButton';
import styles from './LocationHero.module.css';

const LocationHero = ({ city, accent, title, text, images }) => (
    <section className={styles.hero}>
        <div className={styles.grid} aria-hidden="true" />
        <div className={`container ${styles.inner}`}>
            <div className="row align-items-center gy-5">
                <div className="col-lg-6 col-xl-6">
                    <p className={styles.eyebrow}>
                        <span className={styles.rule} aria-hidden="true" />
                        Mobile App Development &middot; {city}
                    </p>
                    <h1 className={styles.title}>
                        <span className={styles.accent}>{accent}</span> {title}
                    </h1>
                    <p className={styles.text}>{text}</p>
                    <div className={styles.actions}>
                        <MyButton text="Get Started" className="btn_white" />
                        <MyButton text="Live Chat" className="chat btn_white" />
                    </div>
                </div>

                <div className="col-lg-6 col-xl-6">
                    <div className={styles.stage} aria-hidden="true">
                        <div className={styles.halo} />
                        {images.map((src, i) => (
                            <div key={src} className={`${styles.phone} ${styles[`phone${i + 1}`]}`}>
                                <Image
                                    src={src}
                                    alt=""
                                    width={298}
                                    height={644}
                                    priority={i === 0}
                                    sizes="(max-width: 575px) 46vw, (max-width: 991px) 30vw, 300px"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default LocationHero;
