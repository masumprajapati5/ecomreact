import ProductBar from '../Components/ProductBar'
import DetailsBar from '../Components/Home/DetailsBar'
import Hero from '../Components/Home/Hero'
import CategoryBar from '../Components/Home/CategoryBar'
import Offer from '../Components/Home/Offer'
import DealBar from '../Components/Home/DealBar'
import DiscontBar from '../Components/Home/DiscountBar'
import Newsletter from '../Components/Home/Newsletter'

const Home = () => {
    return (
        <>
            <Hero />
            <DetailsBar />
            <CategoryBar />
            <ProductBar />
            <Offer />
            <DealBar />
            <DiscontBar />
            <Newsletter />
        </>
    )
}

export default Home