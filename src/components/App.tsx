import {Hero} from "./Hero.tsx";
import {YourResults} from "./YourResults.tsx";
import {Tips} from "./Tips.tsx";
import {Limitations} from "./Limitations.tsx";

export default function App() {
   return (
      <main className="min-h-screen bg-bg-page">
         <Hero/>
         <YourResults/>
         <Tips/>
         <Limitations/>
      </main>
   );
}
