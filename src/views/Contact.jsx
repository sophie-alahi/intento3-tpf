import { Header } from "../components/Header"
import { ToTheTop } from "../components/ToTheTop"

const Contact = () => {
    return <>
        <Header />
        <h1>Contact us</h1>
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

        <ToTheTop />
    </>
}

export { Contact }
