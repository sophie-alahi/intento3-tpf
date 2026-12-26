import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { ToTheTop } from "../components/ToTheTop"

const Contact = () => {
    return <>
        <Header />
        <main className="main-container">
            <div className="contact-banner"><h1 className="contact-h1">Contact us</h1></div>
            <p>Have a question about a breed, found a detail we should update, or want to suggest a dog breed to add to the catalogue? Send us a message using the form below and we will get back to you soon.</p>
            <form className="contact-form" action="https://www.formbackend.com/f/d7c79f3b7207ebae" method="POST" >
                <div className="contact-form-name">
                    <label htmlFor="name">Name</label>
                    <input type="text" name="name" id="name" required />
                </div>
                <div className="contact-form-email">
                    <label htmlFor="email">E-mail</label>
                    <input type="email" name="email" id="email" required />
                </div>
                <div className="topic-contact">
                    <h2>Topic</h2>
                    <div className="contact-form-topic">
                        <input type="radio" name="message-topics" id="addBreed-topic" value="Add breeds" defaultChecked />
                        <label htmlFor="addBreed-topic">Add breeds</label>
                    </div>

                    <div className="contact-form-topic">
                        <input type="radio" name="message-topics" id="question-topic" value="Question" />
                        <label htmlFor="question-topic">Question</label>
                    </div>

                    <div className="contact-form-topic">
                        <input type="radio" name="message-topics" id="other-topic" value="Other" />
                        <label htmlFor="other-topic">Other</label>
                    </div>
                </div>
                <div className="contact-form-textarea">
                    <label htmlFor="message">Your message</label>
                    <textarea name="message" id="message" required></textarea>
                </div>
                <div className="submit-reset-contact-btns">
                    <button className="btn btn-primary" type="submit">Submit</button>
                    <button className="btn btn-secondary" type="reset">Reset</button>
                </div>
            </form>


        </main>
        <ToTheTop />
        <Footer />
    </>
}

export { Contact }
