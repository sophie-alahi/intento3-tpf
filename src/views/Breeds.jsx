import { useState, useEffect } from "react"

import { Header } from "../components/Header"
import { BreedsForm } from "../components/BreedsForm"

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

                const breedsWithPhoto = data.data.map((breed) => {
                    const images = breed.attributes.images || []
                    const randomIndex = Math.floor(Math.random() * images.length)
                    return {
                        ...breed,
                        randomThumb: images[randomIndex]?.thumb || ""
                    }
                })
                setBreeds(breedsWithPhoto)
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

        <section>
            <h2>Edit Breed</h2>
            <BreedsForm />
        </section>
        {
            breeds.map((breed) => <section key={breed.id}>
                <h2>{breed.attributes.name}</h2>
                <h3>Description</h3>
                <p>{breed.attributes.description}</p>
                <figure>
                    <img
                        src={breed.randomThumb}
                        alt={breed.attributes.name}
                    />
                </figure>
                <button>Edit</button>
                <button>Delete</button>
            </section>)
        }
    </>
}

export { Breeds }