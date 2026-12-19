import { useState, useRef } from "react"

const BreedsForm = () => {
    const [imageUrl, setImageUrl] = useState(null);
    const dialogRef = useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageUrl(URL.createObjectURL(file));
            dialogRef.current?.showModal();
        }
    };

    return <form>
        <label htmlFor="breedsName">Breed's name</label>
        <input type="text" name="" id="breedsName" />
        <label htmlFor="breedsDesc">Breed's description</label>
        <textarea id="breedsDesc"></textarea>

        <label className="upload-btn">
            Add photos
            <input type="file" accept="image/*" onChange={handleFileChange} hidden />
        </label>

        <dialog ref={dialogRef}>
            {imageUrl && <img src={imageUrl} alt="Uploaded preview" />}
            <p>Photo added!</p>
            <button onClick={() => dialogRef.current?.close()}>Close</button>
        </dialog>

        <button>Edit</button>

    </form>
}

export { BreedsForm }