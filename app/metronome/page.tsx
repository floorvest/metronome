import Metronome from "../../components/Metronome";
import SiteNav from "../../components/SiteNav";

export default function MetronomePage() {
  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <SiteNav />
      <main
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 16,
        }}
      >
        <Metronome />
      </main>
    </div>
  );
}
