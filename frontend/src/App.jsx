import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";

export default function App() {
  return (
    <>
      <Navbar />

      <main className="page">
        <Hero
          headline="Find your ride,"
          highlight=" anywhere you go."
          description="Rent cars, bikes, and scooters from trusted local rental shops. With our easy-to-use platform, you can book your ride in just a few clicks and enjoy the freedom of exploring your destination at your own pace."
        />
      </main>
    </>
  );
}

