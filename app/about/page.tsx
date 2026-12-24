export default function About() {
  return (
    <div className="min-h-screen bg-purple-50" style={{fontFamily: "times new roman "}} >

         <nav className = "w-full flex flex-wrap justify-between items-center px-5 md:px-10 py-5 gap-5  ">
        <h2 className="text-2xl font-bold text-purple-900" >
          Lavender Dreams
        </h2>

        <div className= "flex gap-8 text-lg text-gray-500 font-lg" >
          <a href="#" className= "hover:text-purple-900 transition duration-200"> Home </a>
          <a href="/shop" className= "hover:text-purple-900 transition duration-200"> Shop </a>
          <a href="/about" className= "hover:text-purple-900 transition duration-200"> About </a>
          <a href="/contact" className= "hover:text-purple-900 transition duration-200">  Contact </a>
         </div>


      </nav>



      <div className="text-center py-24 px-6">
        <p className="text-purple-600 tracking-wide text-l">
            WELCOME TO LAVENDER DREAMS
        </p>
        
        <h2 className="text-6xl font-bold text-purple-950 mt-5">
            A World of Fragrance 
        </h2>

        <p className="text-gray-600 text-xl max-w-3xl mx-auto mt-6 leading-relaxed">
            A scent full of desire. Discover fragrances that 
            reflect your personality, style and individuality.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center px-10 md:px-20 py-16">

        <div>
            <img
            src={"/images/Perfume.jpeg"}
            alt="Lavender Dreams Perfume Collection"
            className="w-full rounded-2xl shadow-2xl"></img>
        </div>

        <div>
            <h2 className="text-4xl font-bold text-purple-900">
                Who We Are
            </h2>

            <p className="text-gray-600 text-lg mt-6 leading-relaxed">
                 Lavender Dreams is a perfume store for fragrance lovers.
                 We bring together a selection of perfumes from different
                 brands, helping you discover scents that suit your
                personality and preferences.

            </p>
               

            <p className="text-gray-600 text-lg mt-6 leading-relaxed">
                From everyday fragrances to something special for
                memorable occasions, we aim to make your fragrance
                shopping experience enjoyable.

            </p>
        </div>
        
      </div>


    <div className="relative mt-10 overflow-hidden text-center flex items-center justify-center min-h-[800px]">
 
        <img
            src="/images/Embrace-collection.jpeg"
             alt="Embrace collection"
             className="absolute inset-0 w-full h-full object-cover"
         />

 
         <div className="absolute inset-0 bg-black/50 "></div>
         <div className="absolute inset-0 backdrop-blur-xs "></div>
 
         <div className="relative z-10 px-6 py-16 max-w-3xl mx-auto">
            <h2 className="text-purple-300 font-bold text-4xl">
                Discover Embrace
            </h2>

            <p className="text-purple-100 text-lg mt-6 leading-relaxed">
                 Explore the Embrace collection, one of the featured
                 perfume brands available at Lavender Dreams.
                 Find a fragrance that speaks to you.
            </p>

            <a  href="/shop"
                 className="inline-block transparent-50 text-purple-100 px-8 py-3 rounded-full mt-8 hover:bg-purple-500 transition duration-200">
                 Explore Our Collection
            </a>
         </div>
    </div>

    <div className="py-20 px-10 bg-white text-center">

        <p className="text-purple-600 tracking-widest text-sm">
            THE LAVENDER DREAMS EXPERIENCE
        </p>

        <h2 className="text-4xl font-bold text-purple-950 mt-4">
            Why Choose Lavender Dreams?
        </h2>

        <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-5">
            We believe every fragrance tells a story.
            Our goal is to help you find a scent that feels truly yours.
        </p>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-14">

            <div className="bg-purple-100 p-8 rounded-2xl hover:shadow-xl transition duration-200">
                
                <h3 className="text-purple-900 text-2xl font-bold">
                    Signature Scents

                </h3>

                <p className="text-gray-600 mt-4 leading-relaxed">
                     Explore a carefully selected range of fragrances from different perfume brands.

                </p>
            </div>


            <div className="bg-purple-100 p-8 rounded-2xl hover:shadow-xl transition duration-200">
               
                <h3 className="text-purple-900 text-2xl font-bold">
                    Quality Selection

                </h3>

                <p className="text-gray-600 mt-4 leading-relaxed">
                     Discover perfumes selected to bring you enjoyable fragrance experiences.

                </p>


            </div>

            <div className="bg-purple-100 p-8 rounded-2xl hover:shadow-xl transition duration-200">
               
                <h3 className="text-purple-900 text-2xl font-bold">
                    Every Occasion 

                </h3>

                <p className="text-gray-600 mt-4 leading-relaxed">
                     Find fragrances for everyday moments and special occasions.

                </p>
            </div>



        </div>

    </div>

 
 
    <div className="bg-purple-950 text-center px-6 py-16">

        <h2 className="text-4xl font-bold text-white">
            Lavender Dreams
        </h2>

        <p className="text-purple-200 italic mt-3">
            Where every fragrance tells a story.
        </p>

        <p className="text-purple-400 max-w-xl mx-auto mt-6 leading-relaxed">
            Discover beautiful fragrances that complement your style and create lasting impressions.
        </p>

        <div className="mt-8">
            <a >
                Follow us on Instagram
            </a>
        </div>


        <div className="border-t border-purple-800 mt-10 pt-6">
            <p className="text-purple-400 text-sm">
                @ 2026 Lavender Dreams. All rights reserved. 
            </p>
        </div>





        






    </div>

    


    


      




            

    </div>
  );
}