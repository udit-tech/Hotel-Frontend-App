import useFetch from "../useFetch"

const HotelTitle = ({ title }) => {

    const { data, loading, error } = useFetch(`https://hotel-backend-app-sahy.vercel.app/hotels/${title}`)
// console.log(data)
    return data ? (

        <>

            <h2>{title}</h2>
            <p><b>Location :</b> {data[0].location}</p>
            <p><b>Rating :</b> {data[0].rating}</p>
            <p><b>Price Range :</b> {data[0].priceRange}</p>




        </>

    ) : (loading && <p>loading...</p>)
}



export default HotelTitle