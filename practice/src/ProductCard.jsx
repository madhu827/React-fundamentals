function ProductCard({receivedproductname,price,isAvailable}){
    
    return(
        <div>
                <p>{receivedproductname} </p>
                <p>{price}</p>
                <p>{isAvailable}</p>
        </div>
    )
}
export default ProductCard