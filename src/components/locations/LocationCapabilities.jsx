'use client';

import { useId, useRef, useState } from 'react';
import Image from 'next/image';
import styles from './LocationCapabilities.module.css';
import reveal from './Reveal.module.css';
import { glueDashes } from './typography';

const pad = (n) => String(n).padStart(2, '0');

const LocationCapabilities = ({ city, title, text, tabs }) => {
    const [active, setActive] = useState(0);
    const tabRefs = useRef([]);
    const baseId = useId();

    const onKeyDown = (e) => {
        const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
        let next;
        if (e.key in keys) next = (active + keys[e.key] + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        else return;
        e.preventDefault();
        setActive(next);
        tabRefs.current[next]?.focus();
    };

    return (
        <section className={styles.capabilities}>
            <div className="container">
                <div className={`row gy-4 align-items-end ${styles.head} ${reveal.reveal}`}>
                    <div className="col-lg-7">
                        <p className={styles.label}>What We Build in {city}</p>
                        <h2 className={styles.title}>{glueDashes(title)}</h2>
                    </div>
                    <div className="col-lg-5">
                        <p className={styles.intro}>{text}</p>
                    </div>
                </div>

                <div className={styles.tabList} role="tablist" aria-label={`${city} app categories`} onKeyDown={onKeyDown}>
                    {tabs.map((tab, i) => (
                        <button
                            key={tab.label}
                            ref={(el) => { tabRefs.current[i] = el; }}
                            id={`${baseId}-tab-${i}`}
                            type="button"
                            role="tab"
                            aria-selected={active === i}
                            aria-controls={`${baseId}-panel-${i}`}
                            tabIndex={active === i ? 0 : -1}
                            className={`${styles.tab} ${active === i ? styles.tabActive : ''}`}
                            onClick={() => setActive(i)}
                        >
                            <span className={styles.tabIndex}>{pad(i + 1)}</span>
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className={styles.body}>
                    <div className={styles.panels}>
                        {tabs.map((tab, i) => (
                            <div
                                key={tab.label}
                                id={`${baseId}-panel-${i}`}
                                role="tabpanel"
                                aria-labelledby={`${baseId}-tab-${i}`}
                                hidden={active !== i}
                                className={styles.panel}
                            >
                                {tab.items.map((item, j) => (
                                    <article key={item.title} className={styles.item}>
                                        <span className={styles.itemIndex}>{pad(i + 1)}.{j + 1}</span>
                                        <h3 className={styles.itemTitle}>{item.title}</h3>
                                        <p className={styles.itemText}>{item.text}</p>
                                    </article>
                                ))}
                            </div>
                        ))}
                    </div>

                    <div className={styles.device} aria-hidden="true">
                        {tabs.map((tab, i) => (
                            <Image
                                key={tab.image}
                                src={tab.image}
                                alt=""
                                width={298}
                                height={644}
                                sizes="280px"
                                className={`${styles.deviceImg} ${active === i ? styles.deviceImgActive : ''}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LocationCapabilities;
