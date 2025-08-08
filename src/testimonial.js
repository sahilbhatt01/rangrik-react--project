import offerlogo from './images/offerin.png'
import backgroundimg from './images/backgroundtest.png'
import star11 from './images/star1.png'
import star22 from './images/star2.png'
import star33 from './images/star3.png'
import star44 from './images/styar4.png'
import star55 from './images/star5.png'
import jesicadiv from './images/jesicabox.png'
import jessBrown from './images/jessbrown.png'
import jesiBrown from './images/jesbrow8.png'
import jesiBrownimg from './images/jessimg.png'
import jesiStar from './images/jes1.png'



const Testimonial = () => (
    <div className="Testimonial">
        <div style={{display: 'flex', width: '100%', height: '406px', backgroundImage: `url(${backgroundimg})`, backgroundSize: 'cover', backgroundRepeat: 'no-repeat', marginTop: '108px'}}>
            <div style={{width: '50%'}}>
              <div style={{marginLeft: '140px'}}> 
                <div style={{display: 'flex', gap: '5px'}}>
                   <div>
                      <p style={{fontSize: '18px', fontWeight: '600', fontFamily: 'sans-serif', color: 'rgba(255, 255, 255, 1)'}}>Our Testimonials</p>
                    </div>
                    <div>
                      <img src={offerlogo} alt='' style={{marginTop: '24px'}}/>
                    </div>
                </div>
                <div>
                    <h1 style={{fontSize: '40px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '6px', color: 'rgba(255, 255, 255, 1)'}}>What They’re Talking</h1>
                    <h1 style={{fontSize: '40px', fontWeight: '600', fontFamily: 'sans-serif', marginTop: '-20px', color: 'rgba(255, 255, 255, 1)'}}>About Company ?</h1>

                </div>
                <div style={{display: 'flex', gap: '19px', marginTop: '71px'}}>
                    <div>
                        <img src= {star11} alt= 'starOne' />
                    </div>
                    <div>
                        <img src= {star22} alt= 'starTwo' />
                    </div>
                    <div>
                       <img src= {star33} alt= 'starThree' />
                    </div>
                    <div>
                       <img src= {star44} alt= 'starFour' />
                    </div>
                    <div>
                       <img src= {star55} alt= 'starFive' />
                    </div>

                </div>
                <div>
                    <p style={{color: 'rgba(207, 207, 207, 1)', fontSize: '13px', fontWeight: '400', fontFamily: 'sans-serif'}}>Trust score 4.5 (Based on 2,500 reviews)</p>
                </div>
              </div>
            </div>
            <div className="jessica"  style={{width: '50%'}}>
                <div style={{width: '497px', backgroundImage: `url(${jesicadiv})`, height: '218px', marginTop: '70px'}}>
                    <div  style={{backgroundImage: `url(${jessBrown})`, width: '497px', height: '34px'}}>
                        <a href='# ' style={{fontSize: '19px', fontWeight: '700', fontFamily: 'sans-serif', color: 'rgba(255, 255, 255, 1)', textDecoration: 'none'}}><h4 style={{marginLeft: '7px', paddingTop: '7px'}}>Jessica Brown</h4></a>

                    </div>
                    <div  style={{backgroundImage: `url(${jesiBrown})`, height: '34px', backgroundRepeat: 'no-repeat', marginLeft: '247px'}}>

                    </div>
                    <div style={{display: 'flex'}}>
                        <div style={{marginLeft: '15px'}}>
                            <p style={{marginTop: '15px'}}>This is due to their excellent service, competitive</p>
                            <p style={{marginTop: '-11px'}}>pricing and customer support. It’s</p>
                            <p style={{marginTop: '-11px'}}>throughly refresing to get such a</p>
                            <p style={{marginTop: '-11px'}}>personal touch. Duis aute irureV</p>
                        </div>
                        <div>
                            <div>
                            <img src= {jesiBrownimg} alt= 'jesicaimg' style={{marginTop: '-18px', marginLeft: '20px'}} />
                            </div>
                            <div>
                                <p style={{fontSize: '13px', fontWeight: '300', fontFamily: 'sans-serif', marginTop: '3px', marginLeft: '20px'}}>Five Reviews</p>
                            </div>
                            <div style={{display: 'flex', gap: '4px', marginTop: '-9px', marginLeft: '-3px'}}>
                                <div>
                                   <img src= {jesiStar} alt= 'jesistar' />
                                </div>
                                <div>
                                   <img src= {jesiStar} alt= 'jesistar' />
                                </div>
                                <div>
                                   <img src= {jesiStar} alt= 'jesistar' />
                                </div>
                                <div>
                                   <img src= {jesiStar} alt= 'jesistar' />
                                </div>
                                <div>
                                   <img src= {jesiStar} alt= 'jesistar' />
                                </div>

                            </div>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    </div>
)
export default Testimonial;