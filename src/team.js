import offerlogo from './images/offerin.png'
import shareIco from './images/shareIcon.png'
import robertimg from './images/robert.png'
import rechard from './images/richard.png'
import Vinci from './images/vinci.png'




const TeamMembers = () => (
    <div className="teamMembers" style={{width: '955px', height: '473px', margin: 'auto'}}>
        <div style={{display: 'flex',marginTop: '70px', gap: '15px',justifyContent:'center'}}>
              <div>
                <p style={{fontSize: '18px', fontWeight: '600', fontFamily: 'sans-serif'}}>What We're Offering</p>
              </div>
              <div>
                <img src={offerlogo} alt='' style={{marginTop: '24px'}}/>
              </div>

        </div>
        <div style={{width: '651px', height: '94px', margin: 'auto'}}>
            <h2 style={{fontSize: '40px',fontWeight: '700', fontFamily: 'sans-serif', letterSpacing: '-2px', marginTop: '-14px', textAlign: 'center'}}>Meet our Professional Team Members</h2>
            <h2 style={{fontSize: '40px',fontWeight: '700', fontFamily: 'sans-serif', marginTop: '-38px', letterSpacing: '-2px', textAlign: 'center'}}>Team Members</h2>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-evenly'}}>
            <div>
                <div>
                    <img src= {robertimg} alt= 'robertimg' />
                </div>
                <div>
                    <a href='#'><img src= {shareIco} alt= 'shareicon' style={{marginLeft: '238px', marginTop: '-46px', position: 'relative'}} /></a>
                </div>
                <div>
                    <p style={{color: 'rgba(207, 207, 207, 1)', fontSize: '13px', fontWeight: '400', fontFamily: 'sans-serif', textAlign: 'center'}}>Co founder of mizox</p>
                </div>
                <div>
                    <a href='#' style={{fontSize: '19px', fontWeight: '700', textAlign: 'center', marginTop: '-3px', textDecoration: 'none', color: 'rgba(0, 0, 0, 1)'}}><h5>Robert</h5></a>
                </div>
            </div>
            <div>
                <div>
                    <img src= {Vinci} alt= 'vinciimg' />
                </div>
                <div>
                    <a href='#'><img src= {shareIco} alt= 'shareicon' style={{marginLeft: '238px', marginTop: '-46px', position: 'relative'}} /></a>
                </div>
                <div>
                    <p style={{color: 'rgba(207, 207, 207, 1)', fontSize: '13px', fontWeight: '400', fontFamily: 'sans-serif', textAlign: 'center'}}>Co founder of mizox</p>
                </div>
                <div>
                    <a href='#' style={{fontSize: '19px', fontWeight: '700', textAlign: 'center', marginTop: '-3px', textDecoration: 'none', color: 'rgba(0, 0, 0, 1)'}}><h5>Vinci</h5></a>
                </div>
            </div>
            <div>
                <div>
                    <img src= {rechard} alt= 'richardimg' />
                </div>
                <div>
                    <a href='#'><img src= {shareIco} alt= 'shareicon' style={{marginLeft: '238px', marginTop: '-46px', position: 'relative'}} /></a>
                </div>
                <div>
                    <p style={{color: 'rgba(207, 207, 207, 1)', fontSize: '13px', fontWeight: '400', fontFamily: 'sans-serif', textAlign: 'center'}}>Co founder of mizox</p>
                </div>
                <div>
                <a href='#'  style={{fontSize: '19px', fontWeight: '700', textAlign: 'center', marginTop: '-3px', textDecoration: 'none', color: 'rgba(0, 0, 0, 1)'}}><h5>Richard William</h5></a>
                </div>
            </div>

        </div>
    </div>

)
export default TeamMembers;