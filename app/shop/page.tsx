import React from 'react'

export default function page() {
  return (

    <div className="bg-purple-200" style={{fontFamily: "times new roman"}} >
<nav className = "w-full flex flex-wrap justify-between items-center px-5 md:px-10 py-5 gap-5  ">
        <h2 className="text-2xl font-bold text-purple-900" >
          Lavender Dreams
        </h2>

        <div className= "flex gap-8 text-lg text-gray-500 font-lg" >
          <a href="/" className= "hover:text-purple-900 transition duration-200"> Home </a>
          <a href="/shop" className= "hover:text-purple-900 transition duration-200"> Shop </a>
          <a href="/about" className= "hover:text-purple-900 transition duration-200"> About </a>
          <a href="/contact" className= "hover:text-purple-900 transition duration-200">  Contact </a>
         </div>



      </nav>

         <div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-900 text-center mt-5">
            Our Collection

        </h1>

        <p className="text-gray-500 text-xl sm:text-2xl md:text-3xl text-center mt-4">
            Discover your signature scent.
        </p>



        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 px-4 sm:px-8 lg:px-12 max-w-6xl mx-auto">

            <div className="bg-purple-200 rounded-2xl shadow-lg p-4 sm:p-5 text-center hover:-translate-y-4 hover:shadow-4xl transition duration-200">

                <img 
                src= "/images/Mellow-100ml.jpeg"
                alt="Meloow 100ml"
                className="w-full object-contain rounded-xl mx-auto transition-transform duration-300 hover:scale-105"></img>

                <h2 className="text-purple-900 text-xl font-bold mt-3">
                    Mellow 100ml
                </h2>

                

                <p className="text-purple-800 text-m mt-1">
                    Rs. 2000

                </p>

                <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    A refreshing and elegant fragrance for your everyday moments, leaving you feeling fresh and confident.
                </p>

                <div className="mt-5 text-left text-sm text-gray-700 leading-relaxed border-t border-purple-300 pt-3">
                    <p><b>Top:</b> Lavender, Cardamom, Artemisia, Bergamot</p>
                    <p className="mt-2"><b>Heart:</b> Tobacco, Cinnamon, Cedar, Iris</p>
                    <p className="mt-2"><b>Base:</b> Vanilla, Musk, Sandalwood, Amber</p>
                </div>

                <button className="bg-purple-800 text-white px-6 py-3 rounded-full mt-5 font-semibold hover:bg-purple-950 hover:scale-105 transition duration-200">
                    Add to cart
                </button>
            </div>

            <div className="bg-purple-200 rounded-2xl shadow-lg p-4 sm:p-5 text-center hover:-translate-y-4 hover:shadow-4xl transition duration-200">

                <img 
                src= "/images/Amber-100ml.jpeg"
                alt="Amber 100ml"
                className="w-full  object-contain rounded-xl mx-auto  transition-transform duration-300 hover:scale-105"></img>

                <h2 className="text-purple-900 font-bold text-xl mt-3">
                    Amber 100ml
                </h2>

                <p className="text-purple-800 text-m mt-1">
                    Rs. 2000

                </p>

                <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    A rich, golden-warm fragrance that wraps you in deep comfort and timeless elegance.
                </p>

               <div className="mt-5 text-left text-sm text-gray-700 leading-relaxed border-t border-purple-300 pt-3">

                    <p><b>Top:</b> Mint, Lavender, Coriander, Green Notes, Rosemary</p>
                    <p className="mt-2"><b>Heart:</b> Geranium, Neroli, Jasmine, Sandalwood</p>
                    <p className="mt-2"><b>Base:</b> Musk, Cedarwood, Amber, Tobacco, Oakmoss</p>
                </div>

                <button className="bg-purple-800 text-white px-6 py-3 rounded-full mt-5 font-semibold hover:bg-purple-950 hover:scale-105 transition duration-300">
                    Add to cart
                </button>
            </div>


             <div className="bg-purple-200 rounded-2xl shadow-lg p-4 sm:p-5 text-center hover:-translate-y-4 hover:shadow-4xl transition duration-200">

                <img 
                src= "/images/Royal-20ml.jpeg"
                alt="Royal 20ml"
                className="w-full  object-contain rounded-xl mx-auto  transition-transform duration-300 hover:scale-105"></img>

                <h2 className="text-purple-900 font-bold text-xl mt-3">
                    Royal 20ml
                </h2>

                <p className="text-purple-800 text-m mt-1">
                    Rs. 500

                </p>

                <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                   A crisp, confident fragrance crafted for sharp everyday presence and effortless elegance.
                </p>

               <div className="mt-5 text-left text-sm text-gray-700 leading-relaxed border-t border-purple-300 pt-3">

                    <p><b>Top:</b> Agarwood (Oud), Woody Notes</p>
                    <p className="mt-2"><b>Heart:</b> Vanilla, Sugar</p>
                    <p className="mt-2"><b>Base:</b> Incense, Labdanum, Musk, Amber</p>

                </div>

                <button className="bg-purple-800 text-white px-6 py-3 rounded-full mt-5 font-semibold hover:bg-purple-950 hover:scale-105 transition duration-300">
                    Add to cart
                </button>
            </div>

            <div className="bg-purple-200 rounded-2xl shadow-lg p-4 sm:p-5 text-center hover:-translate-y-4 hover:shadow-4xl transition duration-200">

                <img 
                src= "/images/Velvet-20ml.jpeg"
                alt="Velvet 20ml"
                className="w-full  object-contain rounded-xl mx-auto  transition-transform duration-300 hover:scale-105 "></img>

                <h2 className="text-purple-900 font-bold text-xl mt-3">
                    Velvet 20ml
                </h2>

                <p className="text-purple-800 text-m mt-1">
                    Rs. 500

                </p>

                <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    A smooth, expressive fragrance balancing soft sweetness with modern allu
                </p>

                <div className="mt-5 text-left text-sm text-gray-700 leading-relaxed border-t border-purple-300 pt-3">
                    <p><b>Top:</b> Bergamot, Lemon Zest, Green Apple</p>
                    <p className="mt-2"><b>Heart:</b> Rose, Jasmine, Saffron</p>
                    <p className="mt-2"><b>Base:</b> Oud, Ambergris, Patchouli, White Musk</p>

                </div>


                <button className="bg-purple-800 text-white px-6 py-3 rounded-full mt-5 font-semibold hover:bg-purple-950 hover:scale-105 transition duration-300">
                    Add to cart
                </button>
            </div>

            <div className="bg-purple-200 rounded-2xl shadow-lg p-4 sm:p-5 text-center hover:-translate-y-4 hover:shadow-4xl transition duration-200">

                <img 
                src= "/images/Mellow-20ml.jpeg"
                alt="Mellow 20ml"
                className="w-full  object-contain rounded-xl mx-auto  transition-transform duration-300 hover:scale-105"></img>

                <h2 className="text-purple-900 text-xl font-bold mt-3">
                    Mellow 20ml
                </h2>

                <p className="text-purple-800 text-m mt-1">
                    Rs. 500

                </p>

                <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    A warm, golden-toned scent that blends relaxed comfort with quiet refinement.
                </p>

                <div className="mt-5 text-left text-sm text-gray-700 leading-relaxed border-t border-purple-300 pt-3">
    
                    <p><b>Top:</b> Lavender, Cardamom, Artemisia, Bergamot</p>
                    <p className="mt-2"><b>Heart:</b> Tobacco, Cinnamon, Cedar, Iris</p>
                    <p className="mt-2"><b>Base:</b> Vanilla, Musk, Sandalwood, Amber</p>

                </div>

                <button className="bg-purple-800 text-white px-6 py-3 rounded-full mt-5 font-semibold hover:bg-purple-950 hover:scale-105 transition duration-300">
                    Add to cart
                </button>
            </div>
            

            <div className="bg-purple-200 rounded-2xl shadow-lg p-4 sm:p-5 text-center hover:-translate-y-4 hover:shadow-4xl transition duration-200">

                <img 
                src= "/images/Magnetic-20ml.jpeg"
                alt="Magnetic 20ml"
                className="w-full  object-contain rounded-xl mx-auto  transition-transform duration-300 hover:scale-105"></img>

                <h2 className="text-purple-900 text-xl font-bold mt-3">
                    Magnetic 20ml
                </h2>

                <p className="text-purple-800 text-m mt-1">
                    Rs. 500

                </p>

                <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    A bold, captivating fragrance built to turn heads and leave a lasting trail.
                </p>

                <div className="mt-5 text-left text-sm text-gray-700 leading-relaxed border-t border-purple-300 pt-3">
    
                    <p><b>Top:</b> Mint, Lavender, Coriander, Green Notes, Rosemary</p>
                    <p className="mt-2"><b>Heart:</b> Geranium, Neroli, Jasmine, Sandalwood</p>
                    <p className="mt-2"><b>Base:</b> Musk, Cedarwood, Amber, Tobacco, Oakmoss</p>

                </div>

                <button className="bg-purple-800 text-white px-6 py-3 rounded-full mt-5 font-semibold hover:bg-purple-950 hover:scale-105 transition duration-300">
                    Add to cart
                </button>
            </div>









            


            

            
        </div>


                <div className="mt-20 px-12 py-16 text-center">

                    <h2 className="text-4xl text-purple-900 font-bold">
                        Discover the Art of Fragrance
                    </h2>

                    <p className="text-xl mt-4 text-gray-600">
                        Every scent tells a story. Make yours unforgettable.
                    </p>

                    <img 
                    src= "/images/Model-curly.jpeg"
                    className="w-sm rounded-2xl max-w-4xl mt-8 mx-auto "
                    > 
                    </img>



                </div>



    </div>


    </div>
   
    





  )
}

