import React from 'react'

export default function page() {
  return (

    <div className="bg-purple-200" style={{fontFamily: "times new roman"}} >
         <div>
        <h1 className="text-5xl font-bold text-purple-900 text-center">
            Our Collection

        </h1>

        <p className="text-gray-500 text-5xl text-center mt-4">
            Descover your signature scent.
        </p>

        <div className="grid grid-cols-5 gap-8 mt-12">

            <div className="bg-purple-200 rounded-2xl shad0w-lg p-5 text-center">

                <img 
                src= "/images/Mellow-100ml.jpeg"
                alt="Meloow 100ml"
                className="w-full  object-contain rounded-xl"></img>

                <h2 className="text-gray-700 mt-3">
                    Mellow 100ml
                </h2>

                <p className="text-purple-800 text-m mt-1">
                    Rs. 2000

                </p>

                <p className="text-gray-600 text-sm mt-1">
                    A refreshing fragnace for your everyday moments.
                </p>
            </div>

            
        </div>




    </div>


    </div>
   
    





  )
}

