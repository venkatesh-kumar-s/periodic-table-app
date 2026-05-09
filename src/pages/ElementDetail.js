import { useParams, Link } from "react-router-dom";
import { elements } from "../data/elements";
import { getElementImage } from "../data/elementImages";
import { useExtractColors } from "react-extract-colors";

const categoryPalettes = {
  "Alkali metal":
    "linear-gradient(135deg, rgba(171, 85, 255, 0.28), rgba(67, 16, 147, 0.5))",
  "Alkaline earth metal":
    "linear-gradient(135deg, rgba(0, 201, 156, 0.28), rgba(10, 54, 48, 0.5))",
  "Transition metal":
    "linear-gradient(135deg, rgba(53, 153, 235, 0.28), rgba(9, 34, 78, 0.52))",
  "Post-transition metal":
    "linear-gradient(135deg, rgba(255, 140, 68, 0.28), rgba(90, 35, 12, 0.52))",
  Metalloid:
    "linear-gradient(135deg, rgba(192, 76, 241, 0.28), rgba(63, 13, 96, 0.52))",
  Nonmetal:
    "linear-gradient(135deg, rgba(95, 206, 255, 0.28), rgba(11, 35, 58, 0.52))",
  "Noble gas":
    "linear-gradient(135deg, rgba(255, 100, 200, 0.28), rgba(62, 13, 54, 0.52))",
  Halogen:
    "linear-gradient(135deg, rgba(255, 125, 218, 0.28), rgba(58, 15, 61, 0.52))",
  Lanthanoid:
    "linear-gradient(135deg, rgba(255, 203, 92, 0.28), rgba(95, 70, 17, 0.52))",
  Actinoid:
    "linear-gradient(135deg, rgba(255, 120, 112, 0.28), rgba(68, 12, 20, 0.52))",
};

function ElementDetail() {
  const { atomicNumber } = useParams();
  const element = elements.find(
    (item) => item.atomicNumber === Number(atomicNumber),
  );
  const imageUrl = getElementImage(element.symbol, element.name, 1600, 900);
  const { colors, dominantColor, darkerColor, lighterColor, loading, error } =
    useExtractColors(imageUrl);

  if (!element) {
    return (
      <main className="page">
        <section className="element-detail">
          <div
            className="detail-banner"
            style={{ background: "rgba(10, 18, 40, 0.9)" }}
          >
            <div className="detail-banner-overlay" />
            <div className="detail-banner-copy">
              <h2>Element not found</h2>
              <p>
                Choose an element from the periodic table to view its details.
              </p>
              <Link className="back-button" to="/">
                Back to table
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const detailStyle = {
    backgroundImage: `linear-gradient(45deg, ${dominantColor}, ${darkerColor}, ${lighterColor})`,
    height: "auto",
  };

  return (
    <main
      className="page"
      style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
    >
      <section
        className="element-detail"
        style={{ ...detailStyle, height: "auto" }}
      >
        <div className="detail-banner">
          <img src={imageUrl} alt={element.name} />
          {/* <div className="detail-banner-overlay" />
          <div className="detail-banner-copy">
            <span className="element-category">{element.category}</span>
            <div className="detail-banner-title">
              <h2>{element.name}</h2>
              <span className="element-symbol-banner">{element.symbol}</span>
            </div>
            <div className="detail-banner-meta">
              <span className="element-badge">#{element.atomicNumber}</span>
              <span className="detail-badge-text">{element.electronConfiguration}</span>
            </div>
          </div> */}
        </div>

        <div className="detail-body">
          <div className="detail-grid">
            <div className="detail-card detail-card-strong">
              <h3>Key properties</h3>
              <div className="property-grid">
                <div className="property-item">
                  <span className="property-label">Atomic Mass</span>
                  <span className="property-value">{element.atomicMass}</span>
                </div>
                <div className="property-item">
                  <span className="property-label">Group</span>
                  <span className="property-value">{element.group}</span>
                </div>
                <div className="property-item">
                  <span className="property-label">Period</span>
                  <span className="property-value">{element.period}</span>
                </div>
                <div className="property-item">
                  <span className="property-label">Classification</span>
                  <span className="property-value">{element.category}</span>
                </div>
              </div>
            </div>

            <div className="detail-card">
              <strong>About {element.name}</strong>
              <p>{element.summary}</p>
            </div>

            <div className="detail-card">
              <strong>Electron shell</strong>
              <p>{element.electronConfiguration}</p>
            </div>
          </div>

          <Link className="back-button" to="/">
            Back to Periodic Table
          </Link>
        </div>
      </section>
      <section
        className="element-detail element-sidebar"
        style={{
          ...detailStyle,
        }}
      >
        bjhbjkbjkbjkbjbib
      </section>
    </main>
  );
}

export default ElementDetail;
