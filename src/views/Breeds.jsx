import { useState, useEffect } from "react"

import { Header } from "../components/Header"

const Breeds = () => {
    const [breeds, setBreeds] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchBreeds = async () => {
            try {
                const response = await fetch("https://dogapi.dog/api/v2/breeds")

                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`)
                }

                const data = await response.json()
                setBreeds(data.data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchBreeds()
    }, [])

    if (loading) return <p>Loading...</p>
    if (error) return <p>Error: {error}</p>

    return <>
        <Header />
        <h1>Breeds catalogue</h1>
        <p>Browse our catalogue and learn about dog breeds.</p>
        {
            breeds.map((breed) => <section key={breed.id}>
                <h2>{breed.attributes.name}</h2>
                <h3>Description</h3>
                <p>{breed.attributes.description}</p>
                <figure>
                    {/* {breed.attributes.images.map((image) => <img key={image.id} src={image.thumb} alt={breed.attributes.name} width="100px"/>)} */}
                    <img
                        src={
                            breed.attributes.images[
                                Math.floor(Math.random() * breed.attributes.images.length)
                            ].thumb
                        }
                        alt={breed.attributes.name}
                    />                        </figure>
            </section>)
        }
    </>
}

export { Breeds }