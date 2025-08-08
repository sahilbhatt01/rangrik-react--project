import rangriklogo from './images/ranglogo.png'
import Vector from './images/Vector.png'
import iconBackground from './images/logobackground.png'
import Fbicon from './images/fbicon.png'
import Twittericon from './images/twittericon.png'
import Instaicon from './images/instaicon.png'
import Galimg from './images/galImg.png'
import mailicon from './images/mailo.png'
import map from './images/landMark.png'



const Footer = () => (
    <div className="footer" style={{backgroundColor: 'rgba(39, 72, 26, 1)', width: '100%'}}>
      <div style={{display: 'flex', marginTop: '79px', justifyContent: 'center', gap: '40px'}}>
        <div style={{marginTop: '79px', marginLeft: '0px', backgroundColor: 'rgba(135, 242, 92, 1)', height: '140px', width: '420px'}}>
           <img src= {rangriklogo} alt= 'renglogo' style={{    marginTop: '21px', marginLeft: '25px'}} />
        </div>
        <div style={{display: 'flex', marginTop: '78px', backgroundColor: 'rgba(0, 0, 0, 1)', height: '140px', width: '737px', justifyContent: 'center', gap: '57px'}}>
            <div>
              <h3 style={{color: 'rgba(255, 255, 255, 1)', fontSize: '25px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '40px'}}>Subscribe now to get</h3>
              <h3 style={{color: 'rgba(255, 255, 255, 1)', fontSize: '25px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '-18px'}}>latest updates</h3>

            </div>
            <div style={{display: 'flex', marginTop: '65px'}}>
              <div>
                 <input type='email' placeholder='Email Address' style={{color: 'rgba(131, 129, 129, 1)', backgroundColor: 'rgba(0, 0, 0, 1)', border: 'none', width: '300px', fontWeight: '600', fontSize: '20px'}} />
                <hr style={{borderTop: '1px solid rgba(131, 129, 129, 1)', width: '326px'}} />

              </div>
              <div>
                 <button style={{backgroundColor: 'rgba(0, 0, 0, 1)', border: 'none'}}><img src= {Vector} alt= 'vector' /></button>

              </div>
            </div>
        </div>

      </div>
      <div style={{display: 'flex', justifyContent: 'space-evenly', marginTop: '100px'}}>
        <div className='about'>
          <div>
            <h2 style={{color: 'rgba(255, 255, 255, 1)', fontSize: '30px', fontWeight: '700', fontFamily: 'sans-serif'}}>About</h2>

          </div>
          <div>
            <p style={{color: 'rgba(255, 255, 255, 1)', fontSize: '15px', fontWeight: '600', fontFamily: 'sans-serif'}}>Desires to obtain pain of itself,</p>
            <p style={{color: 'rgba(255, 255, 255, 1)', fontSize: '15px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '-12px'}}>because it is pain but occasionally</p>
            <p style={{color: 'rgba(255, 255, 255, 1)', fontSize: '15px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '-12px'}}>circumstances.</p>

          </div>
          <div style={{display: 'flex', justifyContent: 'start', gap: '20px'}}>
            <div style={{backgroundImage: `url(${iconBackground})`, height: '54px', width: '54px'}}>
               <a href='#' ><img src= {Fbicon} alt= 'fblogo' style={{marginLeft: '19px', marginTop: '14px'}} /></a>
            </div>
            <div style={{backgroundImage: `url(${iconBackground})`, height: '54px', width: '54px'}}>
            <a href='#' ><img src= {Twittericon} alt= 'twitterlogo' style={{marginLeft: '9px', marginTop: '14px'}} /></a>
            </div>
            <div style={{backgroundImage: `url(${iconBackground})`, height: '54px', width: '54px'}}>
            <a href='#' ><img src= {Instaicon} alt= 'instalogo' style={{marginLeft: '15px', marginTop: '14px'}} /></a>
            </div>

          </div>

        </div>
        <div className='explore'>
          <div>
            <h2 style={{color: 'rgba(255, 255, 255, 1)', fontSize: '30px', fontWeight: '700', fontFamily: 'sans-serif'}}>Explore</h2>

          </div>
          <div>
            <p style={{color: 'rgba(255, 255, 255, 1)', fontSize: '15px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '0px'}}>UI / UX Creative Design</p>
            <p style={{color: 'rgba(255, 255, 255, 1)', fontSize: '15px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '-12px'}}>Website Graphic Design</p>
            <p style={{color: 'rgba(255, 255, 255, 1)', fontSize: '15px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '-12px'}}>Strategy & Digital Marketing</p>
            <p style={{color: 'rgba(255, 255, 255, 1)', fontSize: '15px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '-12px'}}>Data Security Management</p>
            <p style={{color: 'rgba(255, 255, 255, 1)', fontSize: '15px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '-12px'}}>Web & App Developer</p>
          </div>
          

        </div>
        <div className='gallery'>
          <div>
            <h2 style={{color: 'rgba(255, 255, 255, 1)', fontSize: '30px', fontWeight: '700', fontFamily: 'sans-serif'}}>Gallery</h2>

          </div>
          <div style={{display: 'flex'}}>
            <div>
              <img src= {Galimg} alt= 'gallimg' />
            </div>
            <div>
              <img src= {Galimg} alt= 'gallimg' />
            </div>
            <div>
              <img src= {Galimg} alt= 'gallimg' />
            </div>

          </div>
          <div style={{display: 'flex'}}>
          <div>
              <img src= {Galimg} alt= 'gallimg' />
            </div>
            <div>
              <img src= {Galimg} alt= 'gallimg' />
            </div>
            <div>
              <img src= {Galimg} alt= 'gallimg' />
            </div>

          </div>

        </div>
        <div className='contact'>
          <div>
            <h2 style={{color: 'rgba(255, 255, 255, 1)', fontSize: '30px', fontWeight: '700', fontFamily: 'sans-serif'}}>Contact</h2>

          </div>
          <div>
            <img src= {map} alt= 'landmark' style={{marginLeft: '24px'}}/>

          </div>
          <div style={{display: 'flex', gap: '20px', marginTop: '20px'}}>
            <div>
              <img src= {mailicon} alt= 'mailogo' />
            </div>
            <div>
              <p style={{color: 'rgba(255, 255, 255, 1)', fontSize: '15px', fontWeight: '400', fontFamily: 'sans-serif', marginTop: '1px'}}>joria111@gmail.com</p>
            </div>
          </div>
          <div>
             <p style={{color: 'rgba(255, 255, 255, 1)', fontSize: '14px', fontWeight: '400', fontFamily: 'sans-serif', marginLeft: '53px'}}>+919882437714</p>
          </div>

        </div>

      </div>

    </div>
  )
  export default Footer;