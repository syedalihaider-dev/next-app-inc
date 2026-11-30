import MyButton from '@/components/layout/MyButton';
import styles from './LocationFAQ.module.css';
import reveal from './Reveal.module.css';
import { glueDashes } from './typography';

// Native <details> accordion: works without JavaScript and keeps every answer in the HTML.
const LocationFAQ = ({ city, faqs }) => (
    <section className={styles.faq}>
        <div className="container">
            <div className="row gy-5">
                <div className="col-lg-4">
                    <div className={styles.aside}>
                        <p className={styles.label}>{city} FAQs</p>
                        <h2 className={styles.title}>
                            Find Answers to <span>All Your Questions</span>
                        </h2>
                        <MyButton text="Get Started" className="btn_black" />
                    </div>
                </div>
                <div className="col-lg-8">
                    <div className={`${styles.list} ${reveal.reveal}`}>
                        {faqs.map((faq, i) => (
                            <details key={faq.question} name="location-faq" className={styles.item} open={i === 0}>
                                <summary className={styles.question}>
                                    <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
                                    <span className={styles.questionText}>{faq.question}</span>
                                    <span className={styles.icon} aria-hidden="true" />
                                </summary>
                                <div className={styles.answer}>
                                    {faq.answer.map((para) => (
                                        <p key={para}>{glueDashes(para)}</p>
                                    ))}
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default LocationFAQ;
