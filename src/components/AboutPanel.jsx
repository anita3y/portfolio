import { ABOUT_COLLAGE, ABOUT_LETTER, ABOUT_QUOTE } from "../data/about.js";
import { assetUrl } from "../utils/assetUrl.js";
import PhotoCollage, {
  CollageTiltCard,
  DraggableCollagePiece
} from "./PhotoCollage.jsx";

const ID_CARD = assetUrl("/about/id-card.png") + "?v=4";

function AboutCollage() {
  return (
    <PhotoCollage
      photos={ABOUT_COLLAGE}
      ariaLabel="Photos and a favorite quote"
    >
      {({ positions, onMove }) => (
        <>
          <DraggableCollagePiece
            id="sticky"
            className="about-collage__sticky"
            ariaLabel={`Move quote by ${ABOUT_QUOTE.attribution}`}
            pos={positions.sticky}
            onMove={onMove}
          >
            <p className="about-collage__sticky-text">{ABOUT_QUOTE.text}</p>
            <p className="about-collage__sticky-who">{ABOUT_QUOTE.attribution}</p>
          </DraggableCollagePiece>
          <CollageTiltCard className="about-collage__id">
            <img
              className="about-collage__id-img"
              src={ID_CARD}
              alt="Anita Yan ID card — New York University, Interactive Media Arts, Psychology"
              width={2602}
              height={1737}
              draggable={false}
            />
          </CollageTiltCard>
        </>
      )}
    </PhotoCollage>
  );
}

export default function AboutPanel() {
  return (
    <div className="about-page">
      <section className="about-letter" aria-label="About me">
        {ABOUT_LETTER.paragraphs.length ? (
          <p className="about-letter__p">
            {ABOUT_LETTER.paragraphs.map((line, index) => (
              <span key={line.slice(0, 32)}>
                {index > 0 ? <br /> : null}
                {line}
              </span>
            ))}
          </p>
        ) : null}
        {ABOUT_LETTER.signoff ? (
          <p className="about-letter__signoff">{ABOUT_LETTER.signoff}</p>
        ) : null}
      </section>

      <AboutCollage />
    </div>
  );
}
