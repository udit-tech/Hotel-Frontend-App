import React,{useState} from "react";
import AddHotelForm from "./components/AddHotelForm"
import Hotels from "./components/Hotels.jsx"
import HotelTitle from "./components/HotelTitle.jsx"

export default function App(){

    return(

        <>

        <AddHotelForm />
         <Hotels/>
        <HotelTitle title ="Lake View"/>
        
        </>

        
    )
}