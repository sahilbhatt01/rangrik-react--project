import offerlogo from './images/offerin.png'
import uiimg from './images/uiux.png'
import webdesigen from './images/webdesigen.png'
import webdeveloper from './images/webdeveloper.png'
import mask from './images/maski.png'

const offerStyle = {
    offTopDiv: {
        width: '1107px',
        height: '514px',
        margin: 'auto',
        backgroundColor: 'rgba(255, 255, 255, 1)'
    },
    paraStyle: {
        marginTop: '-10px'
    },
    headStyle: {
        textDecoration: "none",

    },
    textDiv: {
        marginLeft: '5px'
    }

}
const Offer = () =>(
    <div className="offer" id='service' style={offerStyle.offTopDiv}>
        <div style={{display: 'flex', justifyContent: 'center', gap: '15px'}}>
            <div>
              <p style={{fontSize: '18px', fontWeight: '600', fontFamily: 'sans-serif'}}>What We're Offering</p>
            </div>
            <div>
              <img src={offerlogo} alt='' style={{marginTop: '24px'}}/>
            </div>

        </div>
        <div style={{textAlign: 'center'}}>
            <h1 style={{fontSize: '44px', fontWeight: '700', fontFamily: 'sans-serif'}}>Services Built Specifically</h1>
            <h1 style={{fontSize: '44px', fontWeight: '700', fontFamily: 'sans-serif', marginTop: '-31px'}}>For Your Business</h1>

        </div>
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
            <div style={{width: '307px', height: '307px', boxShadow: ' 0px 4px 12px 0px rgba(0, 0, 0, 0.25)'}}>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <div>
                    <img src={uiimg} alt='uiuximg' style={{width: '137px', height: '135px'}} />
                </div>
                <div>
                   <img src={mask} alt='Mask' />

                </div>
              </div>
                <div style={offerStyle.textDiv}>
                    <a href='#' style={offerStyle.headStyle}><h3 >UI / UX Creative Desigen</h3></a>
                    <p style={offerStyle.paraStyle}>Sed ut perspiciatis unde omnis iste natus</p>
                    <p style={offerStyle.paraStyle}>error sit voluptatem totam re</p>
                    <p style={offerStyle.paraStyle}>aperiam eaque ipsa</p>

                </div>
            </div>
            <div style={{width: '307px', height: '307px', boxShadow: ' 0px 4px 12px 0px rgba(0, 0, 0, 0.25)'}}>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <div>
                    <img src={webdesigen} alt='webdesimg' style={{width: '135px', height: '128px'}} />
                </div>
                <div>
                    <img src={mask} alt='Mask' />
                </div>
              </div>
                <div style={offerStyle.textDiv}>
                    <a href='#' style={offerStyle.headStyle}><h3 style={{marginTop:'27px'}}>Website Graphic Desigen</h3></a>
                    <p style={offerStyle.paraStyle}>Sed ut perspiciatis unde omnis iste natus</p>
                    <p style={offerStyle.paraStyle}>error sit voluptatem totam re</p>
                    <p style={offerStyle.paraStyle}>aperiam eaque ipsa</p>

                </div>
            </div>
            <div style={{width: '307px', height: '307px',  boxShadow: ' 0px 4px 12px 0px rgba(0, 0, 0, 0.25)'}}>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <div><img src={webdeveloper} alt='webdevimg'  style={{width: '145px', height: '111px'}}/></div>
                <div><img src={mask} alt='Mask' /></div>
              </div>
                <div style={offerStyle.textDiv}>
                    <a href='#' style={offerStyle.headStyle}><h3 style={{marginTop:'43px'}}>Web & App Developer</h3></a>
                    <p style={offerStyle.paraStyle}>Sed ut perspiciatis unde omnis iste natus</p>
                    <p style={offerStyle.paraStyle}>error sit voluptatem totam re</p>
                    <p style={offerStyle.paraStyle}>aperiam eaque ipsa</p>
                    
                </div>
            </div>

        </div>

    </div>
)
export default Offer;