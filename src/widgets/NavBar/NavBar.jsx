import { Link, NavLink } from 'react-router-dom';
import './NavBar.css'
import './media.css'
import profilePicture from '../../assets/images/profilePicture.jpg'
import { useTheme } from '../../theme/ThemeContext';

const NavBar = () => {

    const links = [
        { name: 'HOME', to: '/' },
        { name: 'PROJECTS', to: '/projects' },
        { name: 'ABOUT', to: '/about' },

    ];

    const { toggleTheme } = useTheme()

    return (
        <nav className='nav'>
            <div className="nav__content container">


                <Link to={'/about'} className='nav__picture-about'>
                    <img src={profilePicture} alt="" />
                </Link>


                <ul className='nav__list'>
                    {
                        links.map((link, index) => (
                            <li key={index}>
                                <NavLink to={link.to} className='nav__list-link'>
                                    {link.name}
                                </NavLink>
                            </li>
                        ))
                    }
                </ul>

                <div className='toggle' >
                    <span>DarkTheme</span>
                    <input type="checkbox" onClick={toggleTheme}/>

                </div>
            </div>
        </nav>

    );
};

export default NavBar;
