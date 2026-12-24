export default function Contact() {
  return (

    <div className="min-h-screen bg-pink-100"
    style={{ fontFamily: "times new roman" }}>

         <nav className = "w-full flex flex-wrap  justify-between items-center px-4 md:px-10 py-5 gap-5 ">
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

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-purple-950">
                Contact Us 
            </h1>

            <p className="text-gray-600 text-lg mt-4">
                We would love to hear from you.
            </p>
         </div>


         <div className="grid grid-cols-1 md:grid-cols-2  gap-6 md:gap-10 max-w-6xl mx-auto px-4 sm:px-6  pb-12 md:pb-20">

            <div className="bg-purple-950 text-white rounded-2xl p-5 sm:p-8">

                <h2 className="text-4xl font-bold">
                    Let's Talk

                </h2>

                <p className="text-purple-200 mt-5 leading-relaxed ">
                    Have a question about our fragrances?
                    Want to know more about our collection?
                    We are always happy to help you find your perfect scent.

                </p>

            </div>

            <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-8">

                <h2 className="text-3xl font-bold text-purple-950">
                    Send Us a Message 

                </h2>

                <p className="text-gray-500 mt-3">
                    Fill out the form below. We would love to hear from you.
                </p>

                <form className="mt-8">
                    <label className="block font-semibold mb-2 text-purple-950">
                        Your Name 
                    </label>

                    <input 
                        type="text"
                        placeholder="Enter your name"
                        className="text-gray-600 w-full border border-purple-200 rounded-lg p-3 mb-6"></input>


                <label className="block font-semibold mb-2 text-purple-950">
                    Your Email
                </label>

                <input 
                type="email"
                placeholder="Enter your email"
                className="text-gray-600 w-full border border-purple-200 rounded-lg p-3 mb-6 ">
                </input>


                <label className="block font-semibold mb-2 text-purple-950">
                    Your Message
                </label>

                <textarea
                    rows={5}
                    placeholder="Write your message..."
                    className=" text-gray-600 w-full border border-purple-200 rounded-lg p-3 mb-6 ">

                </textarea>

                <button 
                type="button"
                className="bg-purple-700 text-white px-8 py-3 rounded-full hover:bg-purple-950 transition duration-200">
                    Send Message
                </button>


                
                </form>

            

            </div>

         </div>


         <footer className="bg-purple-950 text-center text-purple-200 py-10 px-6 ">

            <h2 className="text-3xl font-bold text-white">
                Lavender Dreams
            </h2>

            <p className="italic mt-3">
                A scent full of desire
            </p>

            <p className="text-purple-400 text-sm mt-6">
                2026 Lavender Dreams. All rights reserved.
            </p>
         </footer>

         








    </div>
    
  );
}