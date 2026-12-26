const Footer = () => {
    return <footer>
        <section className="brand-column">
            <a className="full-logo" href="/">
                <span className="logo-emoji">🐶</span>
                <span className="logo-text">Fetch!</span>
            </a>
            <p>Explore 280+ dog breeds from around the world—discover their traits, history, and care needs, or add your own favorites to the collection.</p>
        </section>
        <section className="quick-links-column">
            <h2>Explore</h2>
            <nav>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/breeds">Breeds Catalogue</a></li>
                    <li><a href="/about-us">About us</a></li>
                    <li><a href="/contact">Contact</a></li>
                </ul>
            </nav>
        </section>
        <section className="data-n-resources-column">
            <h2>Resources</h2>
            <p>Breed data and photos powered by the Dog API.</p>
            <div className="footer-cta">
                <a className="btn btn-tertiary" href="/contact">Sugest a breed</a>
            </div>
        </section>
        <section className="bottom-bar">
            <p>2026 Fetch! <sup>&copy;</sup> Built with React.</p>
            <p>Made for dog lovers everywhere.</p>
        </section>
    </footer>
}

export { Footer }