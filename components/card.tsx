// Card.tsx
interface Card {
  smallTitle: string;
  mainTitle: string;
  text: string;
  image: string;
  link: string;
}

export default function Card({
  smallTitle,
  mainTitle,
  text,
  image,
  link,
}: Card) {
  return (
    <a href={link} className="card-link">
      <div className="card">

        <div className="card-img-div">
          <img src={image} alt={mainTitle} className="card-img" />
        </div>

        <div className="card-content">
          <h4 className="card-small-title">{smallTitle}</h4>
          <h3 className="card-main-title">{mainTitle}</h3>
          <p className="card-text">{text}</p>
          <div className="card-btn">Explore</div>
        </div>

      </div>
    </a>
  );
}
