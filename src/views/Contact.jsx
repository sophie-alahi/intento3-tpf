import { Header } from "../components/Header"
import { ToTheTop } from "../components/ToTheTop"

const Contact = () => {
    return <>
        <Header />
        <h1>Contact us</h1>
        <form>
            <div>
                <label htmlFor="name">Name</label>
                <input type="text" name="" id="name" required />
            </div>
            <div>
                <label htmlFor="email">E-mail</label>
                <input type="email" name="" id="email" required />
            </div>
            <div>
                <h2>Topic</h2>
                <input type="radio" name="message-topics" id="addBreed-topic" />
                <label htmlFor="addBreed-topic">Add breeds</label>
                <input type="radio" name="message-topics" id="question-topic" />
                <label htmlFor="question-topic">Question</label>
                <input type="radio" name="message-topics" id="other-topic" />
                <label htmlFor="other-topic">Other</label>
            </div>
            <div>
                <label htmlFor="message">Your message</label>
                <textarea name="" id=""></textarea>
            </div>
            <div>
                <button>Submit</button>
                <button>Reset</button>
            </div>
        </form>

                <ToTheTop />

    </>
}

export { Contact }