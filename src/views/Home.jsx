import { Header } from "../components/Header"
import { ToTheTop } from "../components/ToTheTop"

const Home = () => {
    return <>
        <Header />
        <h1>Welcome to <span className="logo">Fetch!</span></h1>

                <ToTheTop />

    </>
}

export { Home }