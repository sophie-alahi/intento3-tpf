// import { useState, useRef } from "react"
// import { Breeds } from "../views/Breeds";

// const BreedsForm = () => {
//     const [imageUrl, setImageUrl] = useState(null);
//     const dialogRef = useRef(null);

//     const [breedName, setBreedName] = useState("")
//     const [breedDesc, setBreedDesc] = useState("")
//     const [breedImage, setBreedImage] = useState("")
//     const [breedToEdit, setBreedToEdit] = useState({})

//     const handleFileChange = (e) => {
//         const file = e.target.files[0];
//         if (file) {
//             setImageUrl(URL.createObjectURL(file));
//             dialogRef.current?.showModal();
//         }
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault()

//         if (!breedToEdit.attributes.name) {
//             const newBreed = { id: crypto.randomUUID(), name, description, image }

//             setBreeds([newBreed, ...breeds])
//         }
//     }


//     return <>
//     <form onSubmit={handleSubmit}>
//         <label>Breed's name</label>
//         <input type="text" value={name} onChange={(e) => setBreedName(e.target.value)} />
//         <label >Breed's description</label>
//         <textarea value={description} onChange={(e) => setBreedDesc(e.target.value)}></textarea>

//         <label className="upload-btn">
//             Add photos
//             <input type="file" accept="image/*" onChange={handleFileChange} hidden />
//         </label>

//         <dialog ref={dialogRef}>
//             {imageUrl && <img src={imageUrl} alt="Uploaded preview" />}
//             <p>Photo added!</p>
//             <button onClick={() => dialogRef.current?.close()}>Close</button>
//         </dialog>

//         <button>Add</button>
//     </form>
//     </>
// }

// export { BreedsForm }