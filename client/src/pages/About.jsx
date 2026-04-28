import { NavLink } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ChatButton from './ChatButton';
import { useSelector } from 'react-redux';

const About = () => {
   const user = useSelector((state) => state.user.currentUser);

  return (
    <div className="min-h-screen flex flex-col">
      
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl text-center font-bold mb-8">About US</h2>
          <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
            <div className="md:w-1/2">
              <h3 className="text-2xl font-semibold mb-4">Connecting Artists with Collectors</h3>
              <p className="text-lg text-gray-600 ">
              At ArtHive, we believe that art is more than just a visual experience—it is a connection between the creator and the admirer. Every artwork tells a story, and we are here to make sure that story reaches the right audience. Our platform is built to bridge the gap between talented artists and passionate buyers, creating a space where creativity thrives and artwork finds its true home.
              </p>
              <h3 className='text-xl font-semibold'>A Marketplace for Art Enthusiasts</h3>
              <p className="text-lg text-gray-600">
              Whether you are an artist looking to showcase your work or a collector searching for the perfect piece, our platform makes the buying and selling of art seamless and rewarding. We provide a space where sellers can present their creations to a global audience, while buyers can explore and purchase original artworks with ease.
              </p>
              <p className="text-lg text-gray-600">
              Our categories span across paintings, sculptures, photography, prints, and more, ensuring that every artistic style and preference is represented. With curated collections and a smooth browsing experience, finding and acquiring art has never been easier.
              </p>
              <h3 className='text-xl font-semibold'>Empowering Artists, Simplifying Sales</h3>
              <p className="text-lg text-gray-600">
              For artists, we offer more than just a marketplace—we provide an opportunity to turn passion into profit. By giving sellers full control over their listings, pricing, and customer interactions, we empower creatives to grow their brand and reach collectors who truly appreciate their work. Whether you’re an emerging artist or an established name, [Your Website Name] is the perfect place to showcase your talent.
              </p>
              <h3 className='text-xl font-semibold'>A Trusted Space for Art Collectors</h3>
              <p className="text-lg text-gray-600">
              For buyers, we ensure a smooth and secure purchasing experience. We carefully verify sellers and provide detailed descriptions, high-quality images, and background information on every artwork. Our goal is to help you find pieces that inspire, elevate your space, and hold long-term value. With secure transactions and reliable customer support, you can buy with confidence.
              </p><br/>
              <h2 className='text-2xl font-semibold'>Why Choose Us?</h2><br/>
              <ul className="text-lg text-gray-600">
                <li>A Wide Range of Artworks – From contemporary to classical, we bring together diverse styles and categories to suit every taste.</li>
                <li>Verified Sellers – We ensure authenticity by working with reputable artists and art dealers.</li>
                <li>Secure Transactions – Our payment system is safe, ensuring a hassle-free experience for buyers and sellers.</li>
                <li>A Supportive Community – More than just a marketplace, we are a thriving community that celebrates creativity and artistic expression.</li>
              </ul>
              <p className="text-lg text-gray-600">
              At ArtHive, we are redefining the way art is bought and sold. Whether you’re here to sell your masterpieces or to find the next great addition to your collection, we welcome you to join our growing network of artists and collectors.
              </p>
              <p className="text-lg text-gray-600">Discover. Connect. Collect. Welcome to the future of buying and selling art.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-white text-center py-4 mt-auto">
        <p>&copy; 2025 My Arts. All Rights Reserved.</p>
      </footer>
      {user && <ChatButton />}
    </div>
  );
};

export default About;