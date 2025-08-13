import './AboutPage.css'
import './media.css'
import aboutMePoster from '../../assets/images/aboutMePoster.jpg';
import gmail from '../../assets/images/gmail.png';
import telegram from '../../assets/images/telegram.png';
import github from '../../assets/images/github.png';
import { useTheme } from '../../theme/ThemeContext';



const AboutPage = () => {
    const { theme } = useTheme()
    return (
        <main className='main'  style={{ background: theme.background, color: theme.text, }}>
            <div className="aboutintro">
                <div className="aboutintro__content container">
                    <p className='aboutintro__title-name'>ABOUT ME</p>
                    <span className='aboutintro__title-text'>IT’S A-ME, MARIO!</span>
                </div>
            </div>

            <section className="title">
                <div className="title__content container">
                    <div className="title__name">
                        <span>ABDUSAMADOV</span>
                        <span> ABDUMALIK ABDUMAJIDOVICH</span>
                        <p>05.09.2009</p>

                    </div>
                </div>
            </section>

            <section className='description'>
                <div className="description__content container">
                    <img src={aboutMePoster} alt="" />
                    <div className="aboutMe__FullDescr">
                        <h3>About me</h3>
                        <span> Я начинающий веб-разработчик, который с головой погружается в мир IT. Сейчас активно изучаю фронтенд и параллельно прокачиваю математику и английский (уровень B1).

                            Регулярно хожу в спортзал — тренировки помогают мне держать фокус, дисциплину и энергию на высоком уровне.

                            В будущем хочу освоить бэкенд (интересен Node.js и Python) или пойти глубже в сферу искусственного интеллекта. Мне нравится разбираться в логике систем, искать алгоритмы и строить из кода что-то осмысленное и полезное.

                            Этот сайт — мой первый шаг к тому, чтобы делиться своими проектами и ростом. Буду рад, если заглянете в раздел с работами — и с удовольствием приму любые советы или фидбэк!</span>
                    </div>
                </div>

            </section>

            <footer className="footer">
                <div className="footer__content container">
                    <div className='socials__content'>
                        <ul>
                            <li><a href="https://t.me/Abu_A_A1"><img src={telegram} alt="tg" /></a></li>
                            <li><a href="https://github.com/1AbuBack1"><img src={github} alt="git" /></a></li>
                            <li><a href="mailto:abdumaloch@gmail.com"><img src={gmail} alt="gmail" /></a></li>
                        </ul>
                    </div>
                </div>
            </footer>
        </main>
    );
};

export default AboutPage;