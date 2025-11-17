import React from 'react';
import Blogs from './blogs';
import Hero from './hero';
import FeaturedHackathons from '../Hackthons/FeaturedHackathons';
import Footer from '../Footer';
function Home() {
    return ( <>
        
        <Hero/>
        <Blogs/>
        <FeaturedHackathons/>
             </>
     );
}

export default Home;