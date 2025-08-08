import offerlogo from './images/offerin.png'
import Article1 from './images/article1.png'
import Shadhin from './images/shadhin.png'
import commentIco from './images/comentIcon.png'
import Article2 from './images/article2.png'
import Article3 from './images/article3.png'
import Client1 from './images/client1.png'
import Client2 from './images/client2.png'
import Client3 from './images/client3.png'
import Client4 from './images/client4.png'
import getstart from './images/getstartedback.png'
import getstartimg from './images/statrtimg.png'
import Getstartlink from './images/getstartlink.png'

const buttonStyle = {
    backgrouondColor: 'rgba(217, 217, 217, 1)',
    width: '74px',
    height: '48px',
    color: 'rgba(131, 129, 129, 1)',
    border: 'none',
    marginTop: '-11px'
  }

const Button = ({ text, style }) => (
    <button style={style}>
      {text}
    </button>
  )


const News = () => (
    <div className="news">
        <div style={{backgroundColor: 'rgba(150, 230, 118, 0.1)'}}>
            <div style={{display: 'flex',marginTop: '70px', gap: '15px',justifyContent:'center'}}>
              <div>
                <p style={{fontSize: '18px', fontWeight: '600', fontFamily: 'sans-serif'}}>What’s Happening</p>
              </div>
              <div>
                <img src={offerlogo} alt='offerlogo' style={{marginTop: '24px'}}/>
              </div>
            </div>
            <div>
               <h1 style={{fontSize: '40px', fontWeight: '600', fontFamily: 'sans-serif', textAlign: 'center', marginTop: '6px'}}>News & Articles</h1>
            </div>
            <div style={{display: 'flex', width: '1141px', height: '435px', justifyContent: 'space-evenly', margin: 'auto'}}>
                <div>
                  <div>
                    <img src={Article1} alt='articleimg' style={{marginTop: '24px'}}/>

                  </div>
                  <div style={{width: '272px', height: '202px', backgroundColor: 'rgba(255, 255, 255, 1)', position: 'relative', marginTop: '-77px', marginLeft: '15px'}}>
                     <div>
                       <img src={Shadhin} alt='shadhinimg' style={{marginTop: '-42px', marginLeft: '12px'}}/>
                     </div>
                     <div>
                        <a href="#" style={{fontSize: '13px', fontWeight: '400', fontFamily: 'sans-serif', textDecoration: 'none', color: 'rgba(131, 129, 129, 1)'}}><p style={{ marginTop: '-4px', marginLeft: '25px' }}>By Shadhin</p></a>

                     </div>
                     <div className='comment'>
                        <h4 style={{fontSize: '19px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '6px', marginLeft: '14px'}}>Let’s understand the</h4>
                        <h4 style={{fontSize: '19px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '-20px', marginLeft: '14px'}}>different types of data</h4>
                     </div>
                     <div>
                       <hr style={{borderTop: '2px solid rgba(217, 217, 217, 1)'}}/>
                     </div>
                     <div style={{display: 'flex'}}>
                        <div>
                          <img src={commentIco} alt='comenticon' style={{marginLeft: '15px'}}/>
                        </div>
                        <div style={{width: '159px'}}>
                          <p style={{fontSize: '13px', fontWeight: '400', fontFamily: 'sans-serif', marginTop: '6px', color: 'rgba(131, 129, 129, 1)', textAlign: 'center'}}>1 Comment</p>
                        </div>
                        <div>
                          <Button text='More' style={buttonStyle}></Button>
                        </div>

                     </div>

                  </div>
                </div>
                <div>
                  <div>
                    <img src={Article2} alt='articleimg' style={{marginTop: '24px'}}/>

                  </div>
                  <div style={{width: '272px', height: '202px', backgroundColor: 'rgba(255, 255, 255, 1)', position: 'relative', marginTop: '-77px', marginLeft: '15px'}}>
                     <div>
                       <img src={Shadhin} alt='shadhinimg' style={{marginTop: '-42px', marginLeft: '12px'}}/>
                     </div>
                     <div>
                        <a href="#" style={{fontSize: '13px', fontWeight: '400', fontFamily: 'sans-serif', textDecoration: 'none', color: 'rgba(131, 129, 129, 1)'}}><p style={{ marginTop: '-4px', marginLeft: '25px' }}>By Shadhin</p></a>

                     </div>
                     <div className='comment'>
                        <h4 style={{fontSize: '19px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '6px', marginLeft: '14px'}}>Let’s understand the</h4>
                        <h4 style={{fontSize: '19px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '-20px', marginLeft: '14px'}}>different types of data</h4>
                     </div>
                     <div>
                       <hr style={{borderTop: '2px solid rgba(217, 217, 217, 1)'}}/>
                     </div>
                     <div style={{display: 'flex'}}>
                        <div>
                          <img src={commentIco} alt='comenticon' style={{marginLeft: '15px'}}/>
                        </div>
                        <div style={{width: '159px'}}>
                          <p style={{fontSize: '13px', fontWeight: '400', fontFamily: 'sans-serif', marginTop: '6px', color: 'rgba(131, 129, 129, 1)', textAlign: 'center'}}>1 Comment</p>
                        </div>
                        <div>
                          <Button text='More' style={buttonStyle}></Button>
                        </div>

                     </div>

                  </div>
                </div>
                <div>
                  <div>
                    <img src={Article3} alt='articleimg' style={{marginTop: '24px'}}/>

                  </div>
                  <div style={{width: '272px', height: '202px', backgroundColor: 'rgba(255, 255, 255, 1)', position: 'relative', marginTop: '-77px', marginLeft: '15px'}}>
                     <div>
                       <img src={Shadhin} alt='shadhinimg' style={{marginTop: '-42px', marginLeft: '12px'}}/>
                     </div>
                     <div>
                        <a href="#" style={{fontSize: '13px', fontWeight: '400', fontFamily: 'sans-serif', textDecoration: 'none', color: 'rgba(131, 129, 129, 1)'}}><p style={{ marginTop: '-4px', marginLeft: '25px' }}>By Shadhin</p></a>

                     </div>
                     <div className='comment'>
                        <h4 style={{fontSize: '19px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '6px', marginLeft: '14px'}}>Let’s understand the</h4>
                        <h4 style={{fontSize: '19px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '-20px', marginLeft: '14px'}}>different types of data</h4>
                     </div>
                     <div>
                       <hr style={{borderTop: '2px solid rgba(217, 217, 217, 1)'}}/>
                     </div>
                     <div style={{display: 'flex'}}>
                        <div>
                          <img src={commentIco} alt='comenticon' style={{marginLeft: '15px'}}/>
                        </div>
                        <div style={{width: '159px'}}>
                          <p style={{fontSize: '13px', fontWeight: '400', fontFamily: 'sans-serif', marginTop: '6px', color: 'rgba(131, 129, 129, 1)', textAlign: 'center'}}>1 Comment</p>
                        </div>
                        <div>
                          <Button text='More' style={buttonStyle}></Button>
                        </div>

                     </div>

                  </div>
                </div>
            </div>
            <div style={{display: 'flex', backgroundImage: 'linear-gradient(to bottom, rgba(39, 72, 26, 0.04), rgba(103, 189, 69, 0.38))', padding: '100px', justifyContent: 'space-evenly'}}>
                <div>
                  <img src={Client1} alt='client1'/>
                </div>
                <div>
                  <img src={Client2} alt='client2' />
                </div>
                <div>
                  <img src={Client3} alt='client3' />
                </div>
                <div>
                   <img src={Client4} alt='client4' />
                </div>

            </div>
            <div style={{display: 'flex', backgroundImage: 'linear-gradient(to bottom, rgba(44, 96, 23, 1), rgba(103, 189, 69, 0.85))',height: '298px', justifyContent: 'end'}}>
                
                <div  style={{backgroundImage: `url(${getstartimg})`, width: '591px'}}>
                   <div>
                    <button style={{backgroundImage: 'linear-gradient(to left, rgba(103, 189, 69, 1), rgba(135, 242, 92, 1), rgba(132, 237, 90, 1))', marginTop: '110px', marginLeft: '210px', borderRadius: '12px', width: '277.94px', height: '84px',border: 'none', color: 'rgba(255, 255, 255, 1)', fontSize: '20px', fontWeight: '700', fontFamily: 'sans-serif'}}>Get Started</button>
                   </div>
                </div>

            </div>
                
        

        </div>

    </div>
)
export default News;