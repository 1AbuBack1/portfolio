import './ProjectPage.css';
import './media.css'
import { useTheme } from '../../theme/ThemeContext';
import CardItem from '../../widgets/CardItem/CardItem';
import NIKE_site from '../../assets/images/NIKE-site.png'
import Notes_site from '../../assets/images/notes-site.png'
import d_Burger_site from '../../assets/images/d-burger-site.png'
import Grayson_site from '../../assets/images/grayson-site.png'
import SilverHouse from '../../assets/images/SilverHouse-site.png'
import VueCinema from '../../assets/images/VueCinema-site.png'
import Weatherapp_site from '../../assets/images/WeatherApp-site.png'
import TNW_site from '../../assets/images/TNW-site.png'
import AboutMe_site from '../../assets/images/aboutMe-site.png'

const ProjectsPage = () => {

    const { theme } = useTheme()

    return (
        <main className='projectP__main' style={{ background: theme.background, color: theme.text, }}>
            <div className="projectintro">
                <div className="projectintro__content container">
                    <h1 className='projectintro__title'>MY PROJECTS</h1>
                    <span className='projectintro__title-text'>MADE WITH LOVE</span>
                </div>
            </div>

            <section className='projectCards'>
                <div className="projectCards__content container">
                    <CardItem title={'About-me'} link={'https://github.com/1AbuBack1/About-me_Adaptive.git'} img={AboutMe_site}/>
                    <CardItem title={'Weather-app'} link={'https://github.com/1AbuBack1/weather-app.git'} img={Weatherapp_site } />
                    <CardItem title={'VUE-cinema'} link={'https://github.com/1AbuBack1/VUE-Cinema.git'} img={VueCinema} />
                    <CardItem title={'TNW'} link={'https://github.com/1AbuBack1/TNW.git'} img={TNW_site}/>
                    <CardItem title={'NIKE'} link={'https://github.com/1AbuBack1/NIKE-adaptive.git'} img={NIKE_site} />
                    <CardItem title={'d_Burger'} link={'https://github.com/1AbuBack1/d_Burger.git'} img={d_Burger_site}/>
                    <CardItem title={'Notes'} link={'https://github.com/1AbuBack1/note-app.git'} img={Notes_site}/>
                    <CardItem title={'Grayson'} link={'https://github.com/1AbuBack1/Grayson.git'}img={Grayson_site} />
                    <CardItem title={'Silver-House'} link={'https://github.com/1AbuBack1/Silver-House.git'} img={SilverHouse}/>

                </div>
            </section>


        </main>
    );
};

export default ProjectsPage;