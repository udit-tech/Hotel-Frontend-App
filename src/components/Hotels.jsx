import useFetch from "../useFetch"
import { useState } from "react"
const Hotels = () => {

    const { data, loading, error } = useFetch("https://hotel-backend-app-sahy.vercel.app/hotels")

    const [successMessage, setSuccessMessage] = useState("")

    const handleClick = async (hotelID) => {

        try {

            const response = await fetch(`https://hotel-backend-app-sahy.vercel.app/hotels/${hotelID}`,

                { method:"DELETE"},
            )
            if (!response.ok){

                throw "Failed to delete Hotel"
            }

            const data = await response.json()
            if (data) {

                setSuccessMessage("Hotel Data deleted successfully")

                window.location.reload()
            }


        }catch (error) {

            console.log(error)
        }



    }

    return (

        <>

            <h2>All Hotels</h2>

            <ul>
                {

                    data?.map((hotel, index) => (

                        <li key={index}>{hotel.name} <button onClick={() => handleClick(hotel._id)}>Delete</button>
                        </li>


                    ))
                }
            </ul>


            <p>{successMessage}</p>




        </>

    )

}


export default Hotels