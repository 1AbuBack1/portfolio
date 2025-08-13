import './CardItem.css';

const CardItem = ({ title,link,img}) => {
    return (
        <div className='cardItem'>
            <img src={img} alt="" className='cardItem__img' />

            <div className="cardItem__content">
                <div className="cardItem__title">
                    <span>Project Title - {title}</span>
                </div>
                <div className="cardItem__btn">
                    <button><a href={link}>Посмотреть код</a></button>
                </div>
            </div>
        </div>
    );
};

export default CardItem;
