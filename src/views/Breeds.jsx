import { useState, useEffect, useRef } from "react"

import { Header } from "../components/Header"
import { href } from "react-router-dom"
import { ToTheTop } from "../components/ToTheTop"
// import { BreedsForm } from "../components/BreedsForm"

const Breeds = () => {

    const [breeds, setBreeds] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [imageUrl, setImageUrl] = useState("")
    const dialogRef = useRef(null)

    const [breedName, setBreedName] = useState("")
    const [breedDesc, setBreedDesc] = useState("")
    const [breedToEdit, setBreedToEdit] = useState(null)
    const [search, setSearch] = useState("")

    const [pageNumber, setPageNumber] = useState(1)
    const [lastPage, setLastPage] = useState(1)





    useEffect(() => {
        const fetchBreeds = async () => {
            try {
                const response = await fetch(`https://dogapi.dog/api/v2/breeds?page[number]=` + pageNumber + `&page[size]=48`)

                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`)
                }

                const data = await response.json()
                setLastPage(data.meta?.pagination?.last || 1)
                setBreeds(data.data)

                const breedsWithPhoto = data.data.map((breed) => {
                    const images = breed.attributes.images || []
                    const randomIndex = Math.floor(Math.random() * (images.length - 1))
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
    }, [pageNumber])

    if (loading) return <p>Loading...</p>
    if (error) return <p>Error: {error}</p>

    /////////

    const changePageNumberUp = () => {
        setPageNumber((prevPage) => prevPage + 1);
    };

    /////////

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageUrl(URL.createObjectURL(file));
            dialogRef.current?.showModal();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!breedToEdit) {
            const newBreed = {
                id: crypto.randomUUID(),
                attributes: { name: breedName, description: breedDesc },
                randomThumb: imageUrl || ""
            }

            setBreeds([newBreed, ...breeds])
        } else {
            const updatedBreed = {
                ...breedToEdit,
                attributes: {
                    ...breedToEdit.attributes,
                    name: breedName,
                    description: breedDesc
                },
                randomThumb: imageUrl || breedToEdit.randomThumb
            }

            setBreeds(breeds.map(breed => breed.id === breedToEdit.id ? updatedBreed : breed))
        }

        setBreedName("")
        setBreedDesc("")
        setImageUrl("")
        setBreedToEdit(null)
    }




    const handleDelete = (id) => {
        setBreeds(breeds.filter((breed) => breed.id !== id))
    }

    const handleEdit = (breed) => {
        setBreedToEdit(breed)
        setBreedName(breed.attributes.name)
        setBreedDesc(breed.attributes.description)
        setImageUrl(breed.randomThumb || "")
    }

    const filteredBreeds = breeds.filter((breed) => breed.attributes.name.toLowerCase().includes(search.toLowerCase()))

    return <>
        <Header />
        <h1>Breeds catalogue</h1>
        
        <section>
            <h2>{breedToEdit ? "Edit Breed" : "Add Breed"}</h2>

            <form onSubmit={handleSubmit}>
                <label>Breed's name</label>
                <input type="text" value={breedName} onChange={(e) => setBreedName(e.target.value)} required />
                <label>Breed's description</label>
                <textarea value={breedDesc} onChange={(e) => setBreedDesc(e.target.value)} required></textarea>

                <label className="upload-btn">
                    Add photos
                    <input type="file" accept="image/*" onChange={handleFileChange} hidden />
                </label>

                <dialog ref={dialogRef}>
                    {imageUrl && <img src={imageUrl} alt="Uploaded preview" />}
                    <p>Photo added!</p>
                    <button type="button" onClick={() => dialogRef.current?.close()}>Close</button>
                </dialog>

                <button>{breedToEdit ? "Edit" : "Add"}</button>
            </form>

        </section>
        <p>Browse our catalogue and learn about dog breeds.</p>
        <p>Total Breeds: {filteredBreeds.length}</p>


            <ToTheTop />




        <section className="pageChangeBtns">
            <button
                onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                disabled={pageNumber === 1}
            >
                Previous page
            </button>

            <span>{pageNumber === 6 ? `Page ${pageNumber} of 6` : `Page ${pageNumber} of ${lastPage}`} </span>




            <button
                onClick={changePageNumberUp}
                disabled={pageNumber >= lastPage}
            >
                Next page
            </button>


        </section>

        <section className="search">
            <input
                type="text"
                placeholder={`Search breeds on page ${pageNumber}`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </section>
        {
            filteredBreeds.map((breed) => <section key={breed.id}>
                <h2>{breed.attributes.name}</h2>
                <h3>Description</h3>
                <p>{breed.attributes.description}</p>
                {breed.randomThumb && (
                    <figure>
                        <img src={breed.randomThumb} alt={breed.attributes.name} />
                    </figure>
                )}
                <button onClick={() => handleEdit(breed)}>Edit</button>
                <button onClick={() => handleDelete(breed.id)}>Delete</button>


            </section>)
        }

        <section className="pageChangeBtns">
            <button
                onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                disabled={pageNumber === 1}
            >
                Previous page
            </button>

            <span>{pageNumber === 6 ? `Page ${pageNumber} of 6` : `Page ${pageNumber} of ${lastPage}`} </span>




            <button
                onClick={changePageNumberUp}
                disabled={pageNumber >= lastPage}
            >
                Next page
            </button>


        </section>
    </>
}

export { Breeds }