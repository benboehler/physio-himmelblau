// Vite selects one of three prop-free homepage components at build time.
declare module "@homepage.astro" {
    const Homepage: typeof import("./components/layout/ContactHome.astro").default;
    export default Homepage;
}
