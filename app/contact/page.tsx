export default function Contact() {
  return (

    <div className="min-h-screen bg-pink-100"
    style={{ fontFamily: "times new roman" }}>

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


         <div className="text-center py-16 px-6 ">

            <h1 className="text-5xl font-bold text-purple-950">
                Contact Us 
            </h1>

            <p className="text-gray-600 text-lg mt-4">
                We would love to hear from you.
            </p>
         </div>








    </div>
    
  );
}