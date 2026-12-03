function Productcard({name, age, image}) {
    return (
        <>
        <div>
            <h1>Product Card</h1>
            <p>Name: {name}</p>
            <p>Age: {age}</p>
            <img src={image} alt={name} />
        </div>
        </>
    )
}

export default Productcard