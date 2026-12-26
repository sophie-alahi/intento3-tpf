import { useState, useEffect, useRef } from "react"

import { Header } from "../components/Header"
import { ToTheTop } from "../components/ToTheTop"
import { Footer } from "../components/Footer"
import { useAuth } from "../context/AuthContext"

const Breeds = () => {

    const [breeds, setBreeds] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [imageUrl, setImageUrl] = useState("")
    const dialogRef = useRef(null)

    const [breedName, setBreedName] = useState("")
    const [breedDesc, setBreedDesc] = useState("")
    const [breedToEdit, setBreedToEdit] = useState(null)

    const [minHeight, setMinHeight] = useState("0")
    const [maxHeight, setMaxHeight] = useState("0")
    const [minWeight, setMinWeight] = useState("0")
    const [maxWeight, setMaxWeight] = useState("0")
    const [minLife, setMinLife] = useState("0")
    const [maxLife, setMaxLife] = useState("0")
    const [exerciseMinutes, setExerciseMinutes] = useState("0")


    const [search, setSearch] = useState("")

    const [pageNumber, setPageNumber] = useState(1)
    const [lastPage, setLastPage] = useState(1)

    const { user } = useAuth()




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

    if (loading) return <p className="loading-state">Loading...</p>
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

        const formattedAttributes = {
            name: breedName,
            description: breedDesc,
            female_height: { min: Number(minHeight), max: Number(maxHeight) },
            male_height: { min: Number(minHeight), max: Number(maxHeight) },
            female_weight: { min: Number(minWeight), max: Number(maxWeight) },
            male_weight: { min: Number(minWeight), max: Number(maxWeight) },
            life: { min: Number(minLife), max: Number(maxLife) },
            traits: {
                ...(breedToEdit?.attributes?.traits || {}),
                exercise_minutes: Number(exerciseMinutes),
            },
        }

        if (!breedToEdit) {
            const newBreed = {
                id: crypto.randomUUID(),
                attributes: formattedAttributes,
                randomThumb: imageUrl || ""
            }

            setBreeds([newBreed, ...breeds])
        } else {
            const updatedBreed = {
                ...breedToEdit,
                attributes: {
                    ...breedToEdit.attributes,
                    ...formattedAttributes,
                },
                randomThumb: imageUrl || breedToEdit.randomThumb
            }

            setBreeds(breeds.map(breed => breed.id === breedToEdit.id ? updatedBreed : breed))
        }

        setBreedName("")
        setBreedDesc("")
        setImageUrl("")
        setMinHeight(0)
        setMaxHeight(0)
        setMinWeight(0)
        setMaxWeight(0)
        setMinLife(0)
        setMaxLife(0)
        setExerciseMinutes(0)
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
        setMinHeight(breed.attributes.female_height?.min ?? 0)
        setMaxHeight(breed.attributes.male_height?.max ?? 0)
        setMinWeight(breed.attributes.female_weight?.min ?? 0)
        setMaxWeight(breed.attributes.male_weight?.max ?? 0)
        setMinLife(breed.attributes.life?.min ?? 0)
        setMaxLife(breed.attributes.life?.max ?? 0)
        setExerciseMinutes(breed.attributes.traits?.exercise_minutes ?? 0)

    }

    const filteredBreeds = breeds.filter((breed) => breed.attributes.name.toLowerCase().includes(search.toLowerCase()))

    return <>
        <Header />

        <main className="main-container">
            <div className="breeds-banner"><h1 className="breeds-h1">Breeds catalogue</h1></div>

            {
                user && <section className="edit-or-add-breed">
                    <h2>{breedToEdit ? ` You can edit the breed here.` : `You can add your breed here.`}</h2>

                    <form onSubmit={handleSubmit}>
                        <fieldset className="main-form">
                            <label>Breed's name</label>
                            <input type="text" value={breedName} onChange={(e) => setBreedName(e.target.value)} required />
                            <label>Breed's description</label>
                            <textarea value={breedDesc} onChange={(e) => setBreedDesc(e.target.value)} required></textarea>

                            <label className="btn upload-btn btn-primary">
                                Add photos
                                <input type="file" accept="image/*" onChange={handleFileChange} hidden />
                            </label>

                            <dialog ref={dialogRef}>
                                {imageUrl && <img src={imageUrl} alt="Uploaded preview" />}
                                <p>Photo added!</p>
                                <button type="button" onClick={() => dialogRef.current?.close()}>Close</button>
                            </dialog>
                        </fieldset>

                        <fieldset className="caract-form">
                            <div>
                                <h3>Height</h3>
                                <div>
                                    <label>Min height</label>
                                    <input type="number" value={minHeight} onChange={(e) => setMinHeight(e.target.value)} /></div>
                                <div>
                                    <label>Max height</label>
                                    <input type="number" value={maxHeight} onChange={(e) => setMaxHeight(e.target.value)} />
                                </div>
                            </div>
                            <div>
                                <h3>Weight</h3>
                                <div>
                                    <label>Min weight</label>
                                    <input type="number" value={minWeight} onChange={(e) => setMinWeight(e.target.value)} />
                                </div>
                                <div>
                                    <label>Max weight</label>
                                    <input type="number" value={maxWeight} onChange={(e) => setMaxWeight(e.target.value)} />
                                </div>
                            </div>
                            <div>
                                <h3>Life span</h3>
                                <div>
                                    <label>Min life span</label>
                                    <input type="number" value={minLife} onChange={(e) => setMinLife(e.target.value)} />
                                </div>
                                <div>
                                    <label>Max life span</label>
                                    <input type="number" value={maxLife} onChange={(e) => setMaxLife(e.target.value)} />
                                </div>
                            </div>
                            <div>
                                <h3>Exercise</h3>
                                <div>
                                    <label>Minutes</label>
                                    <input type="number" value={exerciseMinutes} onChange={(e) => setExerciseMinutes(e.target.value)} />
                                </div>
                            </div>
                        </fieldset>

                        <button className="btn btn-primary edit-or-add-btn">{breedToEdit ? "Edit breed" : "Add breed"}</button>
                    </form>

                </section>
            }
            <p>Browse our catalogue and learn about dog breeds.</p>
            <p>Total Breeds: {filteredBreeds.length}</p>
        </main>

        <ToTheTop />

        <section className="search">
            <input
                type="text"
                placeholder={`Search breeds on page ${pageNumber}`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <p>{filteredBreeds.length === 1 ? `${filteredBreeds.length} breed found` : search && `${filteredBreeds.length} breeds found`}</p>
        </section>



        <section className="page-change-btns">
            <button
                className="btn btn-secondary"
                onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                disabled={pageNumber === 1}
            >
                Previous page
            </button>

            <span>{pageNumber === 6 ? `Page ${pageNumber} of 6` : `Page ${pageNumber} of ${lastPage}`} </span>




            <button
                className="btn btn-secondary"
                onClick={changePageNumberUp}
                disabled={pageNumber >= lastPage}
            >
                Next page
            </button>


        </section>


        <section className="breed-cards">
            {
                filteredBreeds.map((breed) => <article className="card breed-card" key={breed.id}>
                    <div className="breed-name-n-description">
                        <h2>{breed.attributes.name}</h2>
                        <h3>Description</h3>
                        <p>{breed.attributes.description}</p>
                    </div>
                    {breed.randomThumb && (
                        <figure>
                            <img src={breed.randomThumb} alt={breed.attributes.name} />
                        </figure>
                    )}
                    <div className="breed-caract-cards">
                        <div className="breed-caract-card">
                            <h3>Height</h3>
                            {`${breed.attributes.female_height.min} - ${breed.attributes.female_height.max} cm`}
                        </div>
                        <div className="breed-caract-card">
                            <h3>Weight</h3>
                            {`${breed.attributes.female_weight.min} - ${breed.attributes.male_weight.max} kg`}
                        </div>
                        <div className="breed-caract-card">
                            <h3>Life span</h3>
                            {`${breed.attributes.life.min} - ${breed.attributes.life.max} years`}
                        </div>
                        <div className="breed-caract-card">
                            <h3>Exercise</h3>
                            {`${breed.attributes.traits.exercise_minutes} minutes`}
                        </div>
                    </div>


                    {user &&
                        <div className="edit-and-delete-btns">
                            <button className="btn btn-primary" onClick={() => handleEdit(breed)}>Edit</button>
                            <button className="btn btn-delete" onClick={() => handleDelete(breed.id)}>Delete</button>
                        </div>}


                </article>)
            }
        </section>
        <section className="page-change-btns">
            <button
                className="btn btn-secondary"
                onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
                disabled={pageNumber === 1}
            >
                Previous page
            </button>

            <span>{pageNumber === 6 ? `Page ${pageNumber} of 6` : `Page ${pageNumber} of ${lastPage}`} </span>




            <button
                className="btn btn-secondary"
                onClick={changePageNumberUp}
                disabled={pageNumber >= lastPage}
            >
                Next page
            </button>


        </section>

        <Footer />

    </>
}

export { Breeds }