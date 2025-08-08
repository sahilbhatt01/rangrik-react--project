import Mailicon from './images/mailicon.png'
import Mapicon from './images/mapicon.png'
import Fbicon from './images/fbicon.png'
import Twittericon from './images/twittericon.png'
import Instaicon from './images/instaicon.png'

const TopNavStyles= {

  navStyles: 
  {
    display: "flex",
    backgroundColor: "rgba(39, 72, 26, 1)", 
    alignItems: "center",
    height: '51px',
    width: '100%',
},

  linkStyles: 
  {
    fontWeight: 400,
    fontFamily: "roboto",
    textDecoration: "none",
    lineHeight: "15.23px",
    fontSize: "13px",
    color: "rgba(202, 202, 202, 1)",
  },

  mailLogoStyles: {
    width: "26.11px",
    height: "15.45px",
    marginTop: '5px'
  }
 
}
const style = {
 
  // Adding media query..
  '@media (max-width: 500px)': {
    display: 'none',
  },}

const TopNavbar = () => (
  <div className='TopNavbar' style={style}>
    <navbar className='top-navbar' style={TopNavStyles.navStyles}>
      <div style={{width: '50%', display: 'flex', gap: '15px', marginLeft: '128px'}}>
        <div className=''>
         <img src={Mailicon} alt='mailLogo' style={TopNavStyles.mailLogoStyles}/>
        </div>
        <div className=''>
          <a href='#' style={TopNavStyles.linkStyles} target="_blank">joria111@gmail.com</a>
        </div>
        <div className='' >
         <img src={Mapicon} alt='map-logo' />
        </div>
        <div className=''>
          <a href='#' style={TopNavStyles.linkStyles} target="_blank">Dehan Palampur to Sujanpur road</a>
        </div>
      </div>
      <div style={{display: "flex", alignItems: "center", width: '25%',  justifyContent: 'space-evenly'}}>
        <div >
         <a href='#' style={TopNavStyles.linkStyles}><p>Help</p></a>
        </div>
        <div >
         <a href='#' style={TopNavStyles.linkStyles}><p>Support</p></a>
        </div>
        <div>
         <a href='/contact' style={TopNavStyles.linkStyles}><p>Contact</p></a>
        </div>
      </div>
      <div style = {{width:'25%',  justifyContent: 'space-evenly', display: "flex",  marginRight: '128px'}}>
        <a href='https://www.facebook.com/login/' target="_blank"><img src={Fbicon} alt='fb-logo' /></a>
        <a href='https://twitter.com/i/flow/login?redirect_after_login=%2Flogin' target="_blank"><img src={Twittericon} alt='twitter-logo' /></a>
        <a href='https://www.instagram.com/accounts/login/' target="_blank"><img src={Instaicon} alt='insta-logo' /></a>
      </div>
    </navbar>

  </div>
)
export default TopNavbar;
