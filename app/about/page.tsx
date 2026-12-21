export default function About() {
  return (
    <div className="min-h-screen bg-purple-50" style={{fontFamily: "times new roman "}} >

         <nav className = "w-full flex justify-between items-center px-10 py-5  ">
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

    


      




            

    </div>
  );
}