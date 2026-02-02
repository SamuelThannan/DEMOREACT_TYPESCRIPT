import type { ProductType } from "../../types/Types";
import Product from "../Product/Product";

//Här är det inte en product utan en lista med produkter som skickas in
interface ProductListProps{


    products:ProductType[]
}

//Här tar vi emot en lista med produkter och renderar alla dessa 
const ProductList = ({products}: ProductListProps) => {

    //Detta blir en lista med produkter som genereras av Produkt komponenten
    const list = products.map(product => {

        return(<Product product={product} />);
    });

    return (<>{list}</>);

}

export default ProductList;