import Hero from '../components/Hero'
import AboutSection from '../components/AboutSection'
import ProductSlider from '../components/ProductSlider'
import ShopTheLook from '../components/ShopTheLook'
import ShopByCategory from '../components/ShopByCategory'
import LimitedCollection from '../components/LimitedCollection'
import BestSeller from '../components/BestSeller'

const Home = () => {
    return (
        <>
            <Hero />
            <AboutSection />
            <ProductSlider />
            <ShopTheLook />
            <ShopByCategory />
            <LimitedCollection />
            <BestSeller />
        </>
    )
}

export default Home
