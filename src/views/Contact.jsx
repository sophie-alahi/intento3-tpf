import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { ToTheTop } from "../components/ToTheTop"

const Contact = () => {
    return <>
        <Header />
        <main className="main-container">
            <h1>Contact us</h1>
        <p>Have a question about a breed, found a detail we should update, or want to suggest a dog breed to add to the catalogue? Send us a message using the form below and we will get back to you soon.</p>
        <form action="https://www.formbackend.com/f/d7c79f3b7207ebae" method="POST" >
            <div>
                <label htmlFor="name">Name</label>
                <input type="text" name="name" id="name" required />
            </div>
            <div>
                <label htmlFor="email">E-mail</label>
                <input type="email" name="email" id="email" required />
            </div>
            <div>
                <h2>Topic</h2>
                <input type="radio" name="message-topics" id="addBreed-topic" value="Add breeds" defaultChecked />
                <label htmlFor="addBreed-topic">Add breeds</label>

                <input type="radio" name="message-topics" id="question-topic" value="Question" />
                <label htmlFor="question-topic">Question</label>

                <input type="radio" name="message-topics" id="other-topic" value="Other" />
                <label htmlFor="other-topic">Other</label>
            </div>
            <div>
                <label htmlFor="message">Your message</label>
                <textarea name="message" id="message" required></textarea>
            </div>
            <div>
                <button type="submit">Submit</button>
                <button type="reset">Reset</button>
            </div>
        </form>

        
        </main>
        <ToTheTop />
        <Footer />
    </>
}

export { Contact }
