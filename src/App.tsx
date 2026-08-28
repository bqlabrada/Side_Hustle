import Battleground from "./components/Battleground";
import Calculator from "./components/Calculator";
import { Footer, Header, TickerTape } from "./components/Chrome";
import DataTrail from "./components/DataTrail";
import IntelDesk from "./components/IntelDesk";
import OpportunityBoard from "./components/OpportunityBoard";
import Playbook from "./components/Playbook";

export default function App() {
  return (
    <div className="bg-ops noise min-h-screen font-body text-mint antialiased relative">
      {/* ambient fixed layers */}
      <div className="fixed inset-0 grid-lines pointer-events-none z-0" aria-hidden="true" />

      <div className="relative z-10">
        <TickerTape />
        <Header />
        <main>
          <IntelDesk />
          <DataTrail />
          <OpportunityBoard />
          <Battleground />
          <Calculator />
          <Playbook />
        </main>
        <Footer />
      </div>
    </div>
  );
}
