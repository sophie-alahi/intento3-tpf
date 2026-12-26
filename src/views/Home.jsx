import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { ToTheTop } from "../components/ToTheTop"
import { useAuth } from "../context/AuthContext"

const Home = () => {
    const { user } = useAuth()
    return <>
        <Header />
        <section className="hero-section">
            <div className="hero-div">
                <h1>Welcome to <span className="logo">Fetch!</span></h1>
                <h2>Discover Your Next Best Friend: Explore 280+ Dog Breeds</h2>
                <p>Browse our complete catalogue of dog breeds from around the world. Learn about their personalities, history, and traits—or add your own favorite breeds to the collection.</p>
                        
                <div className="hero-btns">
                    <a className="btn btn-primary " href="/breeds">Explore Breeds</a>
                    <a className="btn btn-secondary"  href="/contact">Contact Us</a>
                </div>
            </div>
        </section>

        <main className="main-container">


            <section className="features">
                <article className="features__card">
                    <h2>Comprehensive Breed Catalogue</h2>
                    <p>Search and browse hundreds of dog breeds with clear descriptions and photos to find the right companion for your lifestyle.</p>
                    <a className="btn" href="/breeds">Search breeds</a>
                </article>
                <article className="features__card">
                    <h2>Customize Your Collection</h2>
                    <p>Missing a breed or want to update details? Add new breeds, upload your own photos, and edit entries directly in the catalogue.</p>
                    {
                        user ? <a className="btn" href="/breeds">Customize breeds</a> : <a className="btn" href="/auth">Customize breeds</a>
                    }
                </article>
                <article className="features__card">
                    <h2>Fast & Easy Search</h2>
                    <p>Filter breeds instantly by name across the entire directory without losing your place.</p>
                    <a className="btn" href="/breeds">Search breeds</a>
                </article>
            </section>

            <section className="cta-banner">
                <h2>Have a Breed Suggestion or Question?</h2>
                <p>Let us know which dog breeds you want to see next or send us your feedback.</p>
                <a className="btn btn-primary" href="/contact">Get in Touch</a>
            </section>
        </main>

        <ToTheTop />

        <Footer />
    </>
}

export { Home }