import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { ToTheTop } from "../components/ToTheTop"
const AboutUs = () => {
    return <>
        <Header />
        <main className="main-container about-us-main">
            <div className="contact-banner"><h1 className="aboutus-h1">About <span>Fetch!</span></h1></div>
            <section>
                <h2>Our Mission</h2>
                <p>Every dog has a story, and every future pet owner deserves clear, reliable information before welcoming a new companion home. We created this catalogue to make exploring dog breeds simple, visual, and enjoyable—bringing together hundreds of breeds from around the world in one easy-to-browse place.</p>
            </section>
            <section>
                <h2>What You Can Do Here</h2>
                <p>Every dog has a story, and every future pet owner deserves clear, reliable information before welcoming a new companion home. We created this catalogue to make exploring dog breeds simple, visual, and enjoyable—bringing together hundreds of breeds from around the world in one easy-to-browse place.</p>
                <ul>
                    <li>Explore 280+ Breeds: Browse a growing directory complete with breed histories, temperaments, and photos.</li>
                    <li>Search Instantly: Find specific breeds in seconds across the entire collection.</li>
                    <li>Grow the Collection: Have a favorite breed or mix that isn't listed yet? Add new entries, upload your own photos, and keep details up to date.</li>
                </ul>
            </section>
            <section>
                <h2>About the Project</h2>
                <p>This application was built as an interactive web catalogue powered by live breed data from the Dog API and modern React tools. Whether you are researching your next furry friend or simply love learning about dogs, we are glad you stopped by.</p>
            </section>
            <section className="about-us-cta">
                <h2>Have a Question or Suggestion?</h2>
                <p>Want to recommend a breed or share feedback about the site? Head over to our Contact page—we would love to hear from you.</p>
                <a className="btn btn-primary" href="/contact">Contact</a>
            </section>
        </main>
        <ToTheTop />
        <Footer />
    </>
}

export { AboutUs }