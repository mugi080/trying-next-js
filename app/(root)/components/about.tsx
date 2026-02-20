// About.tsx
export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-gray-800 text-white flex flex-col justify-center items-center px-6 sm:px-10"
    >
      <div className="max-w-4xl text-center">
        <h2 className="text-4xl font-bold mb-6">About Us</h2>
        <p className="text-gray-300 text-lg sm:text-xl">
          Welcome to our website! This is the About section where you can
          introduce your company, team, or project. Add any content you like
          here — text, images, cards, or whatever fits your design.
        </p>
      </div>
    </section>
  );
}
