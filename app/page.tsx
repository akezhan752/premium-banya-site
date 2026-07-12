import Image from "next/image";

const bookingLink =
  "https://wa.me/77018065222?text=" +
  encodeURIComponent("Здравствуйте! Хочу забронировать баню в комплексе «Премиум».");

const rooms = [
  {
    number: "01",
    title: "Баня №1",
    price: "8 000 ₸",
    capacity: "до 6 гостей",
    features: ["Парная на дровах", "Пилинг-зона", "Обливное ведро", "Комната отдыха"],
    image: "/sauna-hero.jpg",
  },
  {
    number: "02",
    title: "Баня №2",
    price: "9 000 ₸",
    capacity: "до 8 гостей",
    features: ["Парная на дровах", "Караоке Evolution", "TV и YouTube", "Комната отдыха"],
    image: "/sauna-dark.jpg",
  },
  {
    number: "03",
    title: "Баня №3",
    price: "10 000 ₸",
    capacity: "до 8 гостей",
    features: ["Парная на дровах", "Бассейн 2,5 × 2,5 м", "Караоке Evolution", "Комната отдыха"],
    image: "/sauna-warm.jpg",
  },
  {
    number: "04",
    title: "Баня №4",
    price: "9 000 ₸",
    capacity: "до 6 гостей",
    features: ["Парная на дровах", "Бильярд", "Караоке", "Обливное ведро"],
    image: "/billiard.jpg",
  },
  {
    number: "05",
    title: "Баня №5",
    price: "9 000 ₸",
    capacity: "до 8 гостей",
    features: ["Парная на дровах", "Караоке Evolution", "TV и YouTube", "Гостевая зона"],
    image: "/sauna-warm.jpg",
  },
  {
    number: "07",
    title: "Баня №7",
    price: "9 000 ₸",
    capacity: "до 6 гостей",
    features: ["Парная на дровах", "Караоке Evolution", "TV и YouTube", "Комната отдыха"],
    image: "/sauna-dark.jpg",
  },
];

const reviews = [
  {
    name: "Ербол Джумабаев",
    text: "Хорошая баня, нам с друзьями понравилась. Цивильное место, пар хороший, кухня тоже на уровне.",
  },
  {
    name: "Роман Юсупов",
    text: "Классная сауна: парная на дровах, чистый бассейн, вкусная кухня. Персонал вежливый, рекомендую.",
  },
  {
    name: "Индира Рахадилова",
    text: "Всё чисто и уютно. Пар на дровах с запахом дерева — настоящее удовольствие. Караоке с отличным звуком.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Премиум — на главную">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>
            <b>ПРЕМИУМ</b>
            <small>банный комплекс</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Основная навигация">
          <a href="#rooms">Бани</a>
          <a href="#vip">VIP</a>
          <a href="#benefits">О комплексе</a>
          <a href="#reviews">Отзывы</a>
          <a href="#contacts">Контакты</a>
        </nav>
        <div className="header-actions">
          <a className="phone-link" href="tel:+77018065222">+7 701 806 52 22</a>
          <a className="button button-small" href={bookingLink} target="_blank" rel="noreferrer">
            Забронировать
          </a>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Открыть меню"><span /><span /><span /></summary>
          <nav>
            <a href="#rooms">Бани</a><a href="#vip">VIP</a><a href="#benefits">О комплексе</a>
            <a href="#reviews">Отзывы</a><a href="#contacts">Контакты</a>
          </nav>
        </details>
      </header>

      <section className="hero" id="top">
        <div className="hero-image" aria-hidden="true">
          <Image src="/sauna-warm.jpg" alt="" fill priority sizes="(max-width: 900px) 100vw, 56vw" />
        </div>
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow"><span /> Банный комплекс · Астана</div>
          <h1>Отдых,<br /><em>который</em> чувствуешь</h1>
          <p className="hero-lead">
            Настоящий пар на дровах, приватные бани и всё для вечера, после которого легко дышится.
          </p>
          <div className="hero-buttons">
            <a className="button" href={bookingLink} target="_blank" rel="noreferrer">Забронировать в WhatsApp <span>↗</span></a>
            <a className="text-link" href="#rooms">Выбрать баню <span>↓</span></a>
          </div>
          <div className="hero-meta">
            <div><strong>24 / 7</strong><span>работаем круглосуточно</span></div>
            <div><strong>4.9 ★</strong><span>рейтинг в 2ГИС</span></div>
            <div><strong>7</strong><span>приватных бань</span></div>
          </div>
        </div>
        <div className="hero-address">
          <span>Астана</span>
          <b>ул. Айнакол, 20</b>
        </div>
      </section>

      <section className="promo-strip" aria-label="Акция">
        <div className="promo-title"><span>АКЦИЯ</span><strong>3 + 1</strong></div>
        <p><b>Четвёртый час — в подарок.</b> В будние дни, с понедельника по четверг.</p>
        <a href={bookingLink} target="_blank" rel="noreferrer">Забронировать по акции ↗</a>
      </section>

      <section className="section rooms-section" id="rooms">
        <div className="section-heading">
          <div>
            <span className="kicker">Выберите свой формат</span>
            <h2>Наши <em>бани</em></h2>
          </div>
          <p>От камерной парной для близких до просторной VIP-зоны для большой компании.</p>
        </div>
        <div className="rooms-grid">
          {rooms.map((room) => (
            <article className="room-card" key={room.number}>
              <div className="room-photo">
                <Image src={room.image} alt={`Интерьер в атмосфере ${room.title}`} fill sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                <span className="room-number">{room.number}</span>
              </div>
              <div className="room-body">
                <div className="room-top">
                  <div><h3>{room.title}</h3><span>{room.capacity}</span></div>
                  <div className="room-price"><b>{room.price}</b><span>за час</span></div>
                </div>
                <ul>{room.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <a href={bookingLink} target="_blank" rel="noreferrer">Выбрать эту баню <span>↗</span></a>
              </div>
            </article>
          ))}
        </div>
        <p className="price-note">Стоимость указана по данным раздела «Цены» в 2ГИС. Уточняйте актуальный тариф при бронировании.</p>
      </section>

      <section className="vip-section" id="vip">
        <div className="vip-photo">
          <Image src="/sauna-hero.jpg" alt="Тёплый интерьер парной" fill sizes="(max-width: 900px) 100vw, 45vw" />
          <span className="vertical-word">ПРЕМИУМ</span>
        </div>
        <div className="vip-content">
          <span className="kicker light">Максимум пространства</span>
          <h2>VIP — когда<br />хочется <em>всего</em></h2>
          <p>Приватная зона до 12 гостей для праздника, встречи с друзьями или большого семейного отдыха.</p>
          <div className="vip-list">
            <span>Парная на дровах</span><span>Хамам</span><span>2 комнаты отдыха</span><span>Караоке Evolution</span>
          </div>
          <div className="vip-bottom">
            <div><b>15 000 ₸</b><span>за час</span></div>
            <a className="button" href={bookingLink} target="_blank" rel="noreferrer">Забронировать VIP <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="section benefits-section" id="benefits">
        <div className="section-heading compact">
          <div><span className="kicker">Всё продумано</span><h2>Почему <em>Премиум</em></h2></div>
        </div>
        <div className="benefits-grid">
          <article><span>01</span><h3>Пар на дровах</h3><p>Живой, глубокий жар и тот самый аромат дерева, за которым возвращаются.</p></article>
          <article><span>02</span><h3>Отдых без пауз</h3><p>Круглосуточный режим: выбирайте удобное время, а не подстраивайтесь под график.</p></article>
          <article><span>03</span><h3>Для своей компании</h3><p>Приватные зоны для 5–12 гостей — без посторонних и лишней суеты.</p></article>
          <article><span>04</span><h3>Всё в одном месте</h3><p>Бассейн, хамам, караоке, бильярд, комнаты отдыха и кухня.</p></article>
        </div>
      </section>

      <section className="mood-section">
        <div className="mood-copy">
          <span className="kicker light">Не просто попариться</span>
          <h2>Собраться.<br />Выдохнуть.<br /><em>Перезагрузиться.</em></h2>
          <p>День рождения, девичник, встреча с друзьями или тихий семейный вечер — здесь легко сделать его своим.</p>
          <a className="button button-light" href={bookingLink} target="_blank" rel="noreferrer">Спланировать отдых <span>↗</span></a>
        </div>
        <div className="mood-gallery">
          <div className="mood-large"><Image src="/sauna-dark.jpg" alt="Тёплая деревянная парная" fill sizes="(max-width: 900px) 100vw, 42vw" /></div>
          <div className="mood-small"><Image src="/billiard.jpg" alt="Бильярдная комната" fill sizes="(max-width: 900px) 45vw, 22vw" /></div>
          <div className="mood-quote"><span>“</span><p>Хороший пар<br />возвращает<br />к себе.</p></div>
        </div>
      </section>

      <section className="section reviews-section" id="reviews">
        <div className="section-heading">
          <div><span className="kicker">Говорят гости</span><h2>Отзывы <em>в 2ГИС</em></h2></div>
          <div className="rating"><b>4.9</b><span>★★★★★<small>550+ оценок</small></span></div>
        </div>
        <div className="reviews-grid">
          {reviews.map((review) => (
            <article key={review.name}><div className="stars">★★★★★</div><p>«{review.text}»</p><footer><span>{review.name.slice(0, 1)}</span><b>{review.name}<small>Отзыв в 2ГИС</small></b></footer></article>
          ))}
        </div>
        <a className="outline-link" href="https://2gis.kz/astana/firm/70000001029478104/tab/reviews" target="_blank" rel="noreferrer">Посмотреть все отзывы в 2ГИС ↗</a>
      </section>

      <section className="contact-section" id="contacts">
        <div className="contact-copy">
          <span className="kicker light">Мы открыты 24/7</span>
          <h2>Ваш отдых<br /><em>начинается здесь</em></h2>
          <div className="contact-list">
            <a href="https://2gis.kz/astana/firm/70000001029478104" target="_blank" rel="noreferrer"><span>Адрес</span><b>Астана, ул. Айнакол, 20 ↗</b></a>
            <a href="tel:+77018065222"><span>Телефон</span><b>+7 701 806 52 22</b></a>
            <a href="tel:+77088065222"><span>Дополнительный</span><b>+7 708 806 52 22</b></a>
            <a href="https://instagram.com/banya.premium" target="_blank" rel="noreferrer"><span>Instagram</span><b>@banya.premium ↗</b></a>
          </div>
          <a className="button" href={bookingLink} target="_blank" rel="noreferrer">Написать в WhatsApp <span>↗</span></a>
        </div>
        <a className="map-card" href="https://2gis.kz/astana/firm/70000001029478104" target="_blank" rel="noreferrer" aria-label="Открыть маршрут в 2ГИС">
          <div className="map-grid" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
          <div className="map-pin"><span>П</span></div>
          <div className="map-label"><b>ПРЕМИУМ</b><span>Айнакол, 20</span></div>
          <div className="map-action">Построить маршрут <span>↗</span></div>
        </a>
      </section>

      <footer className="site-footer">
        <div className="brand footer-brand"><span className="brand-mark" aria-hidden="true"><i /><i /><i /></span><span><b>ПРЕМИУМ</b><small>банный комплекс</small></span></div>
        <p>© 2026. Банный комплекс «Премиум», Астана.</p>
        <a href="#top">Наверх ↑</a>
      </footer>

      <a className="floating-book" href={bookingLink} target="_blank" rel="noreferrer"><span>Бронь</span><b>WhatsApp ↗</b></a>
    </main>
  );
}
