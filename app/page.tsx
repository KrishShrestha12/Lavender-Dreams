

export default function Home() {
  return (
    
    <div className = "min-h-screen"  style={{ fontFamily: "times new roman" }} > 

      <nav className = "w-full flex justify-between items-center px-10 py-5 bg-purple-400 ">
        <h2 className="text-2xl font-bold text-purple-900" >
          Lavender Dreams
        </h2>

        <div className= "flex gap-8 text-lg text-white font-lg" >
          <a href="#" className= "hover:text-purple-900 transition duration-200"> Home </a>
          <a href="#" className= "hover:text-purple-900 transition duration-200"> Shop </a>
          <a href="#" className= "hover:text-purple-900 transition duration-200"> About </a>
          <a href="#" className= "hover:text-purple-900 transition duration-200">  Contact </a>
         </div>



      </nav>







   <div className="bg-cover bg-center min-h-screen flex flex-col   pl-10 "
   style= {{ 
    backgroundImage: "url('/images/Perfume.jpeg')"
   }}
   >
    <h1 className= "text-5xl font-bold text-purple-900 tracking-wider mt-65" >
      Lavender Dreams 
    </h1>

    <p className = "text-purple-900 text-xl tracking-wider mt-4">
      A scent full of desire.
    </p>

    <button className = "mt-6 bg-purple-500 text-white w-60 px-6 py-4 rounded-3xl hover:bg-purple-700 transition duration-200">
      Explore Our Collection 
    </button>

   </div>





   </div>
    
    
    












  );
}
