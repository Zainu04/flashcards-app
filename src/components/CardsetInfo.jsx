// src/components/CardSetInfo.jsx
function CardSetInfo({ title, description, total }) {
    return (
      <div className="card-set-info">
        <h1>{title}</h1>
        <p className="description">{description}</p>
        <p>Total cards: {total}</p>
      </div>
    );
  }
  
  export default CardSetInfo;