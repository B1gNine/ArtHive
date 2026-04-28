import { Link } from 'react-router-dom';
import ChatButton from './ChatButton';
import { useSelector } from 'react-redux';

const Home = () => {
  const user = useSelector((state) => state.user.currentUser);

  return (
    <div>
      <section className="bg-blue-900 text-white text-center py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to ArtHive</h1>
          <p className="text-xl mb-8">Showcasing Arts and Creativity.</p>
        </div>
      </section>

      <div className='text-center mt-4'>
        <h1 className="text-2xl font-bold">Join Our Creative Journey</h1>
        <p className="text-xl mb-4">At ArtHive, we celebrate every form of artistic expression. Our curated collections showcase the passion, talent, and imagination of artists from around the globe. <br /> Whether you're a seasoned collector, an aspiring artist, or someone who simply appreciates beauty, you're welcome here. <br /> Browse our collections, connect with artists, and immerse yourself in the ever-evolving world of art. Let inspiration find you.</p>
      </div>
      
      <div className='relative w-full'>
        <video
          src="videos/painting.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-auto object-cover rounded-lg"
        />
       <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
        <Link to='/collection'>
          <button className="bg-blue-900 text-white px-6 py-3 rounded hover:bg-blue-800 transition text-lg rounded-lg">
            View Our Collections
          </button>
        </Link>
       </div>
      </div>

      <div className='text-center mt-4'>
        <h1 className="text-2xl font-bold">Explore the World of Art</h1>
        <p className="text-xl mb-4">At ArtHive, we believe that art is not just an expression—it's a language that transcends boundaries, speaks emotions, and captures the human spirit in its rawest and most beautiful form. Our platform is dedicated to showcasing a diverse range of artistic mediums, each with its unique voice and impact on the world.</p>
      </div>
        <p className='text-2xl p-4'>Painting <br /> <br /> Painting is where color meets canvas, and dreams meet reality. It allows artists to express their thoughts, emotions, and stories through vibrant visuals. Whether through the classical elegance of oil paints or the bold immediacy of acrylics, painting continues to be one of the most celebrated forms of personal and cultural expression.</p>

        <p className='text-2xl p-4'>Photography <br /> <br /> Photography is more than capturing a moment—it's about freezing time, preserving memory, and telling untold stories through the lens. Whether it’s a portrait brimming with emotion or a landscape bathed in natural light, photography offers a powerful lens into both the external world and the inner self. It blends art and technology to offer a visual narrative that words often cannot express.</p>

        <p className='text-2xl p-4'>Drawing <br /> <br /> Drawing is the foundation of visual art. From the earliest cave sketches to modern digital illustrations, it remains a timeless form of communication and creativity. Using lines, shades, and textures, artists bring imagination to life, conveying everything from simple doodles to intricate compositions. Every stroke holds intention, and every image starts with a line.</p>

        <div className='relative w-full'>
        <video
          src="videos/sculpture.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-auto object-cover rounded-lg"
        />
       <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
        <Link to='/about'>
          <button className="bg-blue-900 text-white px-6 py-3 rounded hover:bg-blue-800 transition text-lg rounded-lg">
            Why Choose Us
          </button>
        </Link>
       </div>
      </div>

        <p className='text-2xl p-4'>Sculpture <br /> <br /> Sculpture brings form into the third dimension. It is the art of shaping materials—such as stone, metal, clay, or wood—into objects of beauty and meaning. Sculptures can be grand and imposing or small and intricate, and they have the power to evoke emotion simply through shape, texture, and space. This tactile art form invites us to explore from every angle.</p>

        <p className='text-2xl p-4'>Architecture <br /> <br /> Architecture is where art meets function. More than just buildings, great architecture tells a story of culture, innovation, and human progress. From soaring cathedrals and historic temples to sleek modern homes, architectural design shapes the environments we live in and influences how we experience the world around us.</p>

        <p className='text-2xl p-4 mb-4'>Printmaking <br /> <br /> Printmaking combines creativity with craft. Through techniques such as etching, lithography, and screen printing, artists produce works that can be replicated while maintaining a unique, handmade quality. It is a medium that celebrates both originality and accessibility, making art available to broader audiences without losing its soul.</p>

      <footer className="bg-gray-800 text-white text-center py-4">
        <p>&copy; 2025 My Arts. All Rights Reserved.</p>
      </footer>
      {user && <ChatButton />}
    </div>
  );
};

export default Home;
