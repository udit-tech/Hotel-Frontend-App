import { useState } from "react";

const AddHotelForm = () => {
  const [formData, updateformData] = useState({
    name: "",
    category: "Budget",
    location: "",
    rating: "",
    website: "",
    phoneNumber: "",
    checkInTime: "",
    checkOutTime: "",
    amenities: "",
    priceRange: "$$ (11-30)",
    reservationsNeeded: false,
    isParkingAvailable: false,
    isWifiAvailable: false,
    isPoolAvailable: false,
    isSpaAvailable: false,
    isRestaurantAvailable: false,
    photos: ""
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    updateformData((prev) => {
      if (type === "checkbox") return { ...prev, [name]: checked };
      if (name === "rating") return { ...prev, [name]: value === "" ? "" : parseInt(value, 10) };
      return { ...prev, [name]: value };
    });
  };

  const handleForm = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch("https://hotel-backend-app-sahy.vercel.app/hotels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (!response.ok) throw "Failed to add Hotel";
      const data = await response.json();
      console.log("Added Hotel ", data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
    <h1>Add New Hotel Data</h1>
      <form onSubmit={handleForm}>
        <label>Name :</label>
        <br />
        <input type="text" name="name" value={formData.name} onChange={handleChange} />
        <br />
        <br />
        <label>Category</label>
        <br />
        <select name="category" onChange={handleChange} value={formData.category}>
          <option value="Budget">Budget</option>
          <option value="Mid-Range">Mid-Range</option>
          <option value="Luxury">Luxury</option>
          <option value="Boutique">Boutique</option>
          <option value="Resort">Resort</option>
          <option value="Other">Other</option>
        </select>
        <br />
        <br />
        <label>Location</label>
        <br />
        <input type="text" name="location" value={formData.location} onChange={handleChange} />
        <br />
        <br />
        <label>Rating</label>
        <br />
        <input type="number" name="rating" value={formData.rating} onChange={handleChange} />
        <br />
        <br />
        <label>Website</label>
        <br />
        <input type="text" name="website" value={formData.website} onChange={handleChange} />
        <br />
        <br />
        <label>Phone Number</label>
        <br />
        <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} />
        <br />
        <br />
        <label>Check in Time</label>
        <br />
        <input type="text" name="checkInTime" value={formData.checkInTime} onChange={handleChange} />
        <br />
        <br />
        <label>Check Out Time</label>
        <br />
        <input type="text" name="checkOutTime" value={formData.checkOutTime} onChange={handleChange} />
        <br />
        <br />
        <label>Amenities</label>
        <br />
        <input type="text" name="amenities" value={formData.amenities} onChange={handleChange} />
        <br />
        <br />
        <label>Price Range</label>
        <br />
        <select name="priceRange" value={formData.priceRange} onChange={handleChange}>
          <option value="$$ (11-30)">$$ (11-30)</option>
          <option value="$$$ (31-60)">$$$ (31-60)</option>
          <option value="$$$$ (61+)">$$$$ (61+)</option>
          <option value="Other">Other</option>
        </select>
        <br />
        <br />
        <label>Reservations Needed</label>
        <br />
        <input type="checkbox" name="reservationsNeeded" checked={formData.reservationsNeeded} onChange={handleChange} /> True
        <br />
        <br />
        <label>Is Parking Available</label>
        <br />
        <input type="checkbox" name="isParkingAvailable" checked={formData.isParkingAvailable} onChange={handleChange} /> True
        <br />
        <br />
        <label>Is Wifi Available</label>
        <br />
        <input type="checkbox" name="isWifiAvailable" checked={formData.isWifiAvailable} onChange={handleChange} /> True
        <br />
        <br />
        <label>Is Pool Available</label>
        <br />
        <input type="checkbox" name="isPoolAvailable" checked={formData.isPoolAvailable} onChange={handleChange} /> True
        <br />
        <br />
        <label>Is Spa Available</label>
        <br />
        <input type="checkbox" name="isSpaAvailable" checked={formData.isSpaAvailable} onChange={handleChange} /> True
        <br />
        <br />
        <label>Is Restaurant Available</label>
        <br />
        <input type="checkbox" name="isRestaurantAvailable" checked={formData.isRestaurantAvailable} onChange={handleChange} /> True
        <br />
        <br />
        <label>Photos</label>
        <br />
        <input type="text" name="photos" value={formData.photos} onChange={handleChange} />
        <br />
        <button type="submit"> Submit</button>
        <br />
      </form>
    </div>
  );
};

export default AddHotelForm;



// import { useState } from "react";


// const AddHotelForm =()=>{


//     const [formData , updateformData]= useState({

//         name : "",
//         category : "",
//         location : "",
//         rating : "",
//         website : "",
//         phoneNumber : "",
//         checkInTime : "",
//         checkOutTime : "",
//         amenities : "",
//         priceRange : "",
//         reservationsNeeded : "",
//         isParkingAvailable: "",
//         isWifiAvailable: "",
//         isPoolAvailable: "",
//         isSpaAvailable: "",
//         isRestaurantAvailable: "",
//         photos: "",

//     })  

//     const handleChange=(e)=>{

//         const {name,value}= e.target

//         updateformData((prevState)=>({...prevState,[name]:name ==="rating"?parseInt(value):value}))
//     }

//      const handleForm =async(event)=>{

//         event.preventDefault()

//         try{

//             const response = await fetch("http://www.localhost:3002/hotels",


//                 {

//                     method:"POST",
//                     headers:{
//                         "Content-Type":"application/json"

//                     },
//                     body : JSON.stringify(formData)
//                 }

//             )

//             if(!response.ok){

//                 throw "Failed to add Hotel"
//             }

//             const data = await response.json()
//             console.log("Added Hotel ", data)





//         }catch(error){

//             console.log(error)
//         }
//     }

//     return(


//         <div>

//             <form action="" onSubmit={handleForm}>


//                 <label htmlFor="">Name :</label>
//                 <br />
//                 <input type="text" name="name" value={formData.name} onChange={handleChange}/>
//                 <br /> <br />
//                 <label htmlFor="">Category</label>
//                 <br />
//                 <select name="category" id="" onChange={handleChange} value={formData.category}>

//                     <option value="Budget">Budget</option>
//                     <option value="Mid-Range">Mid-Range</option>
//                     <option value="Luxury">Luxury</option>
//                     <option value="Boutique">Boutique</option>
//                     <option value="Resort">Resort</option>
//                     <option value="Others">Other</option>

//                 </select>
//                 <br /><br />

//                 <label htmlFor="">Location</label>
//                 <br />
//                 <input type="text" name="location" value={formData.location} onChange={handleChange} />
//                 <br /><br />
//                 <label htmlFor="">Rating</label>
//                 <br />
//                 <input type="number" name="rating" value={formData.rating} onChange={handleChange}/>
//                 <br /><br />
//                 <label htmlFor="">Websight</label>
//                 <br />
//                 <input type="text" name="websight" value={formData.website} onChange={handleChange}/>
//                 <br /> <br />
//                 <label htmlFor="">Phone Number</label>
//                 <br />
//                 <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} />
//                 <br /><br />
//                 <label htmlFor="">Check in Time</label>
//                 <br />
//                 <input type="text" name="checkInTime" value={formData.checkInTime} onChange={handleChange} />
//                 <br /><br />
//                 <label htmlFor="">Check Out Time </label>
//                 <br />
//                 <input type="text" name="checkOutTime" value={formData.checkInTime} onChange={handleChange} />
//                 <br /><br />
//                 <label htmlFor="">Amenities</label>
//                 <br />
//                 <input type="text" name="amenities" value={formData.amenities} onChange={handleChange}/>
//                 <br /><br />
//                 <label htmlFor="">Price Range</label>
//                 <br />

//                 <select name="priceRange" value={formData.priceRange} onChange={handleChange}>
//                     <option value="$$ (11-30)">$$ (11-30)</option>
//                     <option value="$$$ (31-60)">$$$ (31-60)</option>
//                     <option value="$$$$ (61+)">$$$$ (61+)</option>
//                     <option value="Other">Other</option>
//                 </select>
//                 <br /><br />
//                 <label htmlFor="">Reservations Needed</label>
//                 <br />
//                 <input type="checkbox" name="reservationsNeeded" value={formData.reservationsNeeded} onChange={handleChange} />True <br />
//                 <input type="checkbox" name="reservationsNeeded" value={formData.reservationsNeeded} onChange={handleChange}/> False <br/>

//                 <br /><br />

//                 <label htmlFor="">Is Parking Available </label>
//                 <br />
//                 <input type="checkbox" name="isParkingAvailable" value={formData.isParkingAvailable} onChange={handleChange} /> True <br />
//                 <input type="checkbox" name="isParkingAvailable" value={formData.isParkingAvailable} onChange={handleChange}/> False <br />
//                 <br /><br />

//                 <label htmlFor="">Is Wifi Available</label>
//                 <br />
//                 <input type="checkbox" name="isWifiAvailable" value={formData.isWifiAvailable} onChange={handleChange}/> True <br />
//                 <input type="checkbox" name="isWifiAvailable" value={formData.isWifiAvailable} onChange={handleChange}/> False <br />
//                 <br /><br />

//                 <label htmlFor="">Is PoolAvailable</label>
//                 <br />
//                 <input type="checkbox" name="isPoolAvailable" value={formData.isPoolAvailable} onChange={handleChange}/> True <br />
//                 <input type="checkbox" name="isPoolAvailable" value={formData.isPoolAvailable} onChange={handleChange}/> False <br />
//                 <br /><br />

//                 <label htmlFor="">Is Spa Available</label>
//                 <br />
//                 <input type="checkbox" name="isSpaAvailable" value={formData.isSpaAvailable} onChange={handleChange}/> True <br />
//                 <input type="checkbox" name="isSpaAvailable" value={formData.isSpaAvailable} onChange={handleChange}/> False <br />
//                 <br /><br />

//                 <label htmlFor="">Is Restaurant Available</label>
//                 <br />
//                 <input type="checkbox" name="isRestaurantAvailable" value={formData.isRestaurantAvailable} onChange={handleChange} />True <br />
//                 <input type="checkbox"  name="isRestaurantAvailable" value={formData.isRestaurantAvailable} onChange={handleChange}/>False <br />

//                 <br /><br />

//                 <label htmlFor="">Photos</label>
//                 <br />
//                 <input type="text" name="photos" value={formData.photos} onChange={handleChange} />
// <br />
//                 <button type="submit"> Submit</button>


//             </form>





//         </div>
//     )
// }

// export default AddHotelForm;