import PropTypes from "prop-types";

export function Painting({ imageUrl, title, author, price, quantity}){
  return (
     <div>
      <img src={imageUrl} alt={title} width="480"/>
      <h2>{title}</h2>
      <p>
         Автор: <a href={author.url}>{author.tag}</a>
      </p>
      <p>Цена: {price} кредитов</p>
      <p>Доступность: {quantity <= 10 ? 'заканчивается' : 'или есть в наличии'}</p>
      <button type="button">Добавить в корзину</button>
  </div>

  )
};

 Painting.propTypes = {
    imageUrl: PropTypes.string.isRequired,
    title:  PropTypes.string.isRequired,
    author:  PropTypes.string.isRequired,
    price:  PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired
 };