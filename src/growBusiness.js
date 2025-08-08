import business1 from './images/businesI.png'
import business2 from './images/businesZ.png'
import business3 from './images/businesE.png'
import offerlogo from './images/offerin.png'
import tickicon from './images/tick.png'
import rectangle from './images/Rectangle.png'




const growBusStyles = {
    topDiv: {
        width: '100%',
        height: '585px',
        backgroundColor: 'rgba(39, 72, 26, 1)',
        marginTop: '95px',
        display: 'flex',
        justifyContent: 'space-between'


    },
    photoDIv: {
        width: '50%',

    },
    bus1Style: {
        width: '340px',
        height: '270px',
        marginTop: '84px',
        marginLeft: '170px'
    },
    bus2Style: {
        width: '288px',
        height: '231px',
        marginLeft: '379px',
        marginTop: '-99px',

    },
     headingStyle: {
        fontSize: '40px',
        fontWeight: '700', 
        fontFamily: 'sans-serif',
        marginTop: '-16px'
        
     },
     paraStyle: {
        color: 'rgba(207, 207, 207, 1)',
        fontSize: '13px',
        fontWeight: '400', 
        fontFamily: 'sans-serif',
        marginTop: '-7px'

     }, headingDiv: {
        margin: 'auto',
        width: '453px'
     }
}


const GrowBusiness = () => (
    <div className="grow" id='page' style={growBusStyles.topDiv}>
        <div>
            <div><img src={business1} alt= 'busimg1' style={growBusStyles.bus1Style}/></div>
            <div><img src={business2} alt= 'busimg2' style={growBusStyles.bus2Style}/></div>

        </div>
        <div style={{width: '56%'}}>
            <div style={{display: 'flex',marginTop: '70px', gap: '15px',justifyContent:'center'}}>
              <div>
                <p style={{fontSize: '18px', fontWeight: '600', fontFamily: 'sans-serif'}}>What We're Offering</p>
              </div>
              <div>
                <img src={offerlogo} alt='' style={{marginTop: '24px'}}/>
              </div>

            </div>
            <div style={growBusStyles.headingDiv}>
              <h2 style={growBusStyles.headingStyle}>Are You Ready To Grow</h2>
              <h2 style={{fontSize: '40px',fontWeight: '700', fontFamily: 'sans-serif',marginTop: '-38px'}}>Your Businesses</h2>
            </div>
            <div style={growBusStyles.headingDiv}>
              <p style={growBusStyles.paraStyle}>Lorem ipsum dolor sit amet, consectetur notted adipisicing elit sed do</p>
              <p style={growBusStyles.paraStyle}>eiusmod tempor incididunt ut labore et simply free text dolore magna</p> 
              <p style={growBusStyles.paraStyle}>aliqua lonm andhn </p>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-evenly', marginTop: '25px'}}>
              <div className='planing'>
                  <div style={{display: 'flex', gap: '13px'}}>
                      <div>
                        <img src={tickicon} alt= 'tick1' />
                      </div>
                      <div>
                        <h5 style={{color: 'rgba(255, 255, 255, 1)', fontSize: '19px', fontWeight: '700', fontFamily: 'sans-serif', marginTop: '3px'}}>Project Planning</h5>
                      </div>
                  </div>
                  <div>
                    <p style={growBusStyles.paraStyle}>Lorem ipsum dolor sit amet,</p>
                    <p style={growBusStyles.paraStyle}>consectetur notted adipisicing</p>
                    <p style={growBusStyles.paraStyle}>elit sed do</p>

                  </div>
                  <div style={{marginTop: '50px'}}>
                    <h2 style={{color: 'rgba(103, 189, 69, 1)', fontSize: '40px', fontWeight: '700'}}>8855,555</h2>
                  </div>
                  <div>
                    <p style={{color: 'rgba(207, 207, 207, 1)', fontSize: '13px', fontWeight: '400', fontFamily: 'sans-serif', marginTop: '-22px'}}>Professional and Skilled Contractors</p>
                  </div>

              </div>
              <div className='quality'>
                    <div style={{display: 'flex', gap: '13px'}}>
                      <div>
                        <img src={tickicon} alt= 'tick2' />
                      </div>
                      <div>
                        <h5 style={{color: 'rgba(255, 255, 255, 1)', fontSize: '19px', fontWeight: '700', fontFamily: 'sans-serif', marginTop: '3px'}}>Building Quality</h5>
                      </div>
                    

                    </div>
                    <div>
                       <p style={growBusStyles.paraStyle}>Lorem ipsum dolor sit amet,</p>
                       <p style={growBusStyles.paraStyle}>consectetur notted adipisicing</p>
                       <p style={growBusStyles.paraStyle}>elit sed do</p>
                    </div>
                    <div style={{display: 'flex', marginTop: '28px', gap: '24px'}}>
                        <div>
                           <img src={rectangle} alt= 'rectang' />
                        </div>
                        <div>
                        <img src={business3} alt= 'busin3' />
                        </div>

                    </div>
                
              </div>
            </div>

        </div>

    </div>

)
export default GrowBusiness;