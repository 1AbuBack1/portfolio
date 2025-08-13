import './HomePage.css'
import './media.css'
import { useTheme } from '../../theme/ThemeContext';
import CardItem from '../../widgets/CardItem/CardItem';
import AboutMe_site from '../../assets/images/aboutMe-site.png'
import VueCinema from '../../assets/images/VueCinema-site.png'
import Weatherapp_site from '../../assets/images/WeatherApp-site.png'


const HomePage = () => {
    const { theme } = useTheme()


    return (
        <main className='homeP__main' style={{ background: theme.background, color: theme.text, }}>
            <div className="homeintro">
                <div className="homeintro__content container">
                    <p className='homeintro__title-name'>ABDUMALIK</p>
                    <p className='homeintro__title-surname'>ABDUSAMADOV</p>
                    <span className='homeintro__title-profession '>WEB-DESIGNER</span>
                </div>
            </div>

            <section className='aboutMe'>
                <div className="aboutMe__content container">
                    <h1 className="aboutMe__title">About Me</h1>
                    <p className="aboutMe__description">
                        Привет! Меня зовут Абдумалик, я начинающий IT-специалист из Ташкента, Узбекистан. Родился в 2009 году. С детства увлекаюсь технологиями, программированием и всем, что связано с IT.

                        Закончил обучение в  PROWEB, где активно развиваю свои навыки в веб-разработке, дизайне и решении технических задач. Участвую в командных проектах, учусь работать с современными инструментами и постоянно расширяю свои знания.
                    </p>


                </div>
            </section>

            <section className='mySkills'>
                <div className="mySkills__content container">
                    <h1 className="mySkills__title">My Skills</h1>
                    <div className='mySkills__description'>
                        <p>HTML,  CSS,  Java Script,  ReactJS,  NodeJS,  Git,  VSCode,  Chrome,  Figma</p>

                    </div>
                </div>
            </section>

            <section className="projectCards">
                <div className="projectCards__content container">
                    <CardItem title={'About-me'} link={'https://github.com/1AbuBack1/About-me_Adaptive.git'} img={AboutMe_site} />
                    <CardItem title={'Weather-app'} link={'https://github.com/1AbuBack1/weather-app.git'} img={Weatherapp_site} />
                    <CardItem title={'VUE-cinema'} link={'https://github.com/1AbuBack1/VUE-Cinema.git'} img={VueCinema} />
                </div>
            </section>

        </main>

    );
};

export default HomePage;