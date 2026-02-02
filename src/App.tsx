
import './App.css'
import Person from './components/Person/Person'
//import Product from './components/Product/Product';
import type { ProductType } from './types/Types';
import ProductList from './components/ProductList/ProductList';

function App() {

  //Vi skapar upp ett objekt av typen ProductType som skickas in till komponenten
  //const productObj:ProductType = {id:1, title:"Iphone", price:8999};

  const products: ProductType[] = [
    {id:1, title:"Iphone", price:8999},
    {id:2, title:"Samsung", price:9999}

  ];

  return (
    <>
    <ProductList products={products} />
      {/*<Product product = {productObj} />*/}
      <Person name="Lisa" email="lisa@gmail.com"/>
    </>
  )
}

export default App
