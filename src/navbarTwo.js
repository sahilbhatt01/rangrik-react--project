import rangrickLogo from './images/rangriklogo.png'
import thinkigLogo from './images/think.png'
import searchLogo from './images/search.png'
import {Link} from 'react-router-dom';


const navbarTwoStyles = {
navStyletwo: { 
  display: 'flex',
  backgroundColor: 'rgba(150, 230, 118, 0.1)',
  maxWidth: '100%',
  alignItems: "center",
},
logoStyle: {
  width: '25%',
  display: 'flex',
  justifyContent: 'space-evenly',
  marginTop: '7px'
},
navOption: {
  width: '50%',
  display: 'flex',
  justifyContent: 'space-evenly'
},
navfonts: {
  fontFamily: "sans-serif",
  fontWeight: 1000,
  fontSize: "16px",
  textDecoration: "none",
  color: 'rgba(12, 12, 12, 1)'

},
searchOpt: {
  width: '25%',
  display: 'flex',
  justifyContent: 'space-evenly',
  alignItems: 'center'
},
queryFonts: {
  fontFamily: "robot",
  fontWeight: 1000,
  fontSize: "16px",
  textDecoration: "none",
  color: 'rgba(124, 123, 123, 1)'
}
}
const NavbarTwo = () => (
  
  <div className='NavbarTwo' style={navbarTwoStyles.navStyletwo}>
      <div style={navbarTwoStyles.logoStyle}>
       <a href='/'><img src={rangrickLogo} alt='rangrikLogo' /></a>
      </div>
      
      <div style={navbarTwoStyles.navOption}>
        <div >
         <a href='/' style={navbarTwoStyles.navfonts}><p>Home</p></a>
        </div>
        <div >
         <a href='#page' style={navbarTwoStyles.navfonts}><p>Pages</p></a>
        </div>
        <div>
         <a href='#service' style={navbarTwoStyles.navfonts}><p>Services</p></a>
        </div>
        <div>
         <a href='#projects' style={navbarTwoStyles.navfonts}><p>Projects</p></a>
        </div>
        <div>
         <a href='#blog' style={navbarTwoStyles.navfonts}><p>Blog</p></a>
        </div>
        <div>
         <Link to='/shop' style={navbarTwoStyles.navfonts}><p>Shop</p></Link>
        </div>
      </div>
      <div style={navbarTwoStyles.searchOpt}>
        <div>
         <img src={thinkigLogo} alt='thinkingLogo' /> 
        </div>
        <div>
          <p style={navbarTwoStyles.queryFonts}>Have any question ?</p>
          <p style={navbarTwoStyles.queryFonts}>+919882437714</p>
        </div>
        <div style={{marginRight: '10px'}}>
         <img src={searchLogo} alt='searchLogo' /> 
        </div>
      </div>
  </div>

)
export default NavbarTwo;