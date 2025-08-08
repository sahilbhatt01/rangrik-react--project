import rangrickLogo from '../images/rangriklogo.png'
import searchLogo from '../images/search.png'
import Cart from '../images/cart.png'
import { useState } from 'react'

const Sidebar = () => (
         <div className='menu' style={{backgroundColor: 'rgb(39, 72, 26)', width: '19rem', position: 'absolute', opacity: '' , height: '100%'}}>
            <div>
                <button style={{height: '71px', width: '307px', backgroundColor: 'rgba(103, 189, 69, 1)', color: 'rgb(255, 255, 255)', fontSize: '20px', fontWeight: '700'}}>Search By Catagory</button>
            </div>
            <div>
              <div>
                 <button style={{height: '71px', width: '307px', backgroundColor: 'rgba(103, 189, 69, 1)', color: 'rgb(255, 255, 255)', fontSize: '20px', fontWeight: '700'}}>FrontEnd Development</button>
              </div>
              <div>
                 <button style={{height: '71px', width: '307px', backgroundColor: 'rgba(103, 189, 69, 1)', color: 'rgb(255, 255, 255)', fontSize: '20px', fontWeight: '700'}}>BackEnd Development</button>
              </div>
              <div>
                 <button style={{height: '71px', width: '307px', backgroundColor: 'rgba(103, 189, 69, 1)', color: 'rgb(255, 255, 255)', fontSize: '20px', fontWeight: '700'}}>UI / UX Figma Desigen</button>
              </div>
              <div>
                 <button style={{height: '71px', width: '307px', backgroundColor: 'rgba(103, 189, 69, 1)', color: 'rgb(255, 255, 255)', fontSize: '20px', fontWeight: '700'}}>PHP Development</button>
              </div>
              <div>
                 <button style={{height: '71px', width: '307px', backgroundColor: 'rgba(103, 189, 69, 1)', color: 'rgb(255, 255, 255)', fontSize: '20px', fontWeight: '700'}}>React Development</button>
              </div>
              <div>
                 <button style={{height: '71px', width: '307px', backgroundColor: 'rgba(103, 189, 69, 1)', color: 'rgb(255, 255, 255)', fontSize: '20px', fontWeight: '700'}}>Angular Development</button>
              </div>
              <div>
                 <button style={{height: '71px', width: '307px', backgroundColor: 'rgba(103, 189, 69, 1)', color: 'rgb(255, 255, 255)', fontSize: '20px', fontWeight: '700'}}>Python Development</button>
              </div>
              <div>
                 <button style={{height: '71px', width: '307px', backgroundColor: 'rgba(103, 189, 69, 1)', color: 'rgb(255, 255, 255)', fontSize: '20px', fontWeight: '700'}}>Artificial Inteligence</button>
              </div>
              <div>
                 <button style={{height: '71px', width: '307px', backgroundColor: 'rgba(103, 189, 69, 1)', color: 'rgb(255, 255, 255)', fontSize: '20px', fontWeight: '700'}}>Data Science</button>
              </div>
              <div>
                 <button style={{height: '71px', width: '307px', backgroundColor: 'rgba(103, 189, 69, 1)', color: 'rgb(255, 255, 255)', fontSize: '20px', fontWeight: '700'}}>Digital Marketing</button>
              </div>
              <div>
                 <button style={{height: '71px', width: '307px', backgroundColor: 'rgba(103, 189, 69, 1)', color: 'rgb(255, 255, 255)', fontSize: '20px', fontWeight: '700'}}>Content Writing</button>
              </div>
            </div>

         </div>
)

const ShopHead = () =>{
const [visible, setVisible] = useState(false);

  return (
    <div className="shopHead">
        <div style={{display: 'flex', backgroundColor: 'rgb(39, 72, 26)'}}>
                
                <div style={{display: 'flex', width: '30%'}}>
                    <div>
                      <button style={{fontSize: '40px', background: 'none', border: 'none', color: 'rgba(103, 189, 69, 1)', cursor: 'pointer'}} onClick={()=> {setVisible(!visible)}}>
                        &#9776;
                      </button>
                    </div>
                    <div style={{}}>
                       <a href='/'><img src={rangrickLogo} alt='rangrikLogo' /></a>
                    </div>
                </div>
                <div style={{display: 'flex', alignItems: 'center', width: '70%', justifyContent: 'space-evenly'}}>
                   <div style={{width: '71%'}}>
                    <input type='search' placeholder='Search Products'  style={{ height: '40px', width: '100%', fontSize: '20px', fontWeight: '700'}}/>
                   </div>
                   <div>
                    <button style={{ height: '40px', backgroundColor: 'rgba(103, 189, 69, 1)'}}><img src={searchLogo} alt='searchLogo' /></button>
                   </div>
                   <div>
                    <button style={{ height: '40px', backgroundColor: 'rgba(103, 189, 69, 1)', color: 'rgb(255, 255, 255)', fontSize: '20px', fontWeight: '700'}}>Login</button>
                   </div>
                   <div>
                    <button style={{ height: '40px', backgroundColor: 'rgba(103, 189, 69, 1)', color: 'rgb(255, 255, 255)', fontSize: '20px', fontWeight: '700'}}>New User</button>
                   </div>
                   <div>
                    <button style={{backgroundColor: 'rgba(103, 189, 69, 1)'}}><img src={Cart} alt='cart' /></button>
                   </div>
                </div>
        </div>
       { visible && <div><Sidebar /></div>}
    </div>

);};
export default ShopHead;