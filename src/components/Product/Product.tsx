import type { ProductType } from "../../types/Types";

interface ProductProps {
    product:ProductType

}

//Vi har typat att komponenten tar emot ett objekt av typen ProductType
const Product = ({product}:ProductProps) => {

    return(<>
            <h2>{product.title}</h2>
            <p>{product.price}</p>
    </>);

    
}

export default Product;

