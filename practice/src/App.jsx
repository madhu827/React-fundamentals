import ProductCard from "./ProductCard.jsx"
import Profile from "./Profile.jsx"
function App() {
const productname="mahindra"
    const price=1200000
    const isAvailable=true

  return (
    <>
    <ProductCard receivedproductname={productname} price={price} isAvailable={isAvailable=== true?"stock is available ":"out of stock"}/>

      
    </>
  )
}

export default App
