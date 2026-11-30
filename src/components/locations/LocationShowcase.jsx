import Image from 'next/image';
import MyButton from '@/components/layout/MyButton';
import LazyVideo from './LazyVideo';
import styles from './LocationShowcase.module.css';
import reveal from './Reveal.module.css';

const BADGES = [
    { src: '/locations/badges/clutch.webp', alt: 'Clutch Top B2B Companies Global', width: 118, height: 118 },
    { src: '/locations/badges/appfutura.webp', alt: 'AppFutura Top Mobile App Development Companies', width: 114, height: 112 },
    { src: '/locations/badges/marketplace.webp', alt: 'UpCity Marketplace Top Web Designer', width: 95, height: 96 },
    { src: '/locations/badges/expertise.webp', alt: 'Expertise.com Best Mobile App Developers 2024', width: 99, height: 99 },
];

const LocationShowcase = ({ title, text }) => {
    // Headlines like "Less Friction. More Revenue. Happier Users." read best one beat per line.
    const beats = title.split(/(?<=\.)\s+/);

    return (
        <section className={styles.showcase}>
            <div className="container">
                <div className={`${styles.panel} ${reveal.reveal}`}>
                    <div className={styles.media}>
                        <LazyVideo src="/locations/location-showreel.webm" className={styles.video} />
                    </div>
                    <div className={styles.content}>
                        <h2 className={styles.title}>
                            {beats.map((beat, i) => (
                                <span key={beat} className={i === beats.length - 1 ? styles.lastBeat : undefined}>
                                    {beat}
                                </span>
                            ))}
                        </h2>
                        <p className={styles.text}>{text}</p>
                        <div className={styles.actions}>
                            <MyButton text="Get Started" className="btn_white" />
                            <MyButton text="Live Chat" className="chat btn_white" />
                        </div>
                        <ul className={styles.badges}>
                            {BADGES.map(({ src, alt, width, height }) => (
                                <li key={src}>
                                    <Image src={src} alt={alt} width={width} height={height} sizes="72px" />
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LocationShowcase;
