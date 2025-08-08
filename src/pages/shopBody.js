
import ProductLayout from '../layout/productLayout';
import products from './data'
import { Route, Routes} from 'react-router-dom';



function ProductsDisplay() {

console.log(products,'products')
    return ( 
<>

{  
 products.map(product=>    
<div key = {product._id} style={{width: '25%'}}>
    <a href='' style={{textDecoration: 'none'}} >
    <div  style={{display: 'flex', flexDirection: 'column', height: '435px', boxShadow: ' 0px 4px 12px 0px rgba(0, 0, 0, 0.25)', width: '95%', margin: '3%', contentVisibility: 'auto'}}>
       <div className='productImage'>
          <img src={product.image} alt='uiuximg' style={{width: '100%', height: '300px'}} />
       </div>
       <div className='productName' style={{display: 'flex', justifyContent: 'space-evenly'}}>
        <div>
          <h3>{product.pName}</h3>
        </div>
        <div>
           <h3>${product.price} / hour</h3>
        </div>
       </div>
       <div className='productDiscription'>
          <p>{product.discription}</p>
       </div>
    </div>
    </a>
</div>)
  }
  </>
    );
}





const ShopBody = () => (
  <div>
      <Routes>
        <Route path='/products/:id' Component={ProductLayout} />
      </Routes>
      <div style={{display: 'flex', flexFlow: 'row wrap'}}>
         <ProductsDisplay />
          
      </div>
 </div>

)
export default ShopBody;