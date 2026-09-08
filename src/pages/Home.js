import PeriodicTable from "../components/PeriodicTable";
import ChemistrySidebar from "../components/SideBar";

function Home() {
  return (
    <main className="page" style={{ display: "flex" }}>
      <ChemistrySidebar />
      <div style={{ margin: "auto" }}>
        <section className="hero">
          <p className="eyebrow">Periodic Palette</p>
          <h1>Explore the full periodic table in one vibrant dashboard.</h1>
          <p>
            Click any element to open its detail page. The design combines a
            trending glassmorphism palette with clear element layout for a
            modern chemical browsing experience.
          </p>
          <div className="legend">
            <span className="legend-chip">Alkali metal</span>
            <span className="legend-chip">Alkaline earth</span>
            <span className="legend-chip">Transition metal</span>
            <span className="legend-chip">Post-transition</span>
            <span className="legend-chip">Metalloid</span>
            <span className="legend-chip">Nonmetal</span>
            <span className="legend-chip">Halogen</span>
            <span className="legend-chip">Noble gas</span>
            <span className="legend-chip">Lanthanide / Actinide</span>
          </div>
        </section>
        <PeriodicTable />
      </div>
    </main>
  );
}

export default Home;
