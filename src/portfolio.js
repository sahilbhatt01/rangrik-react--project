import offerlogo from './images/offerin.png'
import Recentimg from './images/recentProject.png'


const Portfolio = () => (
    <div className="portfolio" id='projects'>
        <div style={{display: 'flex',marginTop: '70px', gap: '15px',justifyContent:'center'}}>
              <div>
                <p style={{fontSize: '18px', fontWeight: '600', fontFamily: 'sans-serif'}}>Recent Portfolio</p>
              </div>
              <div>
                <img src={offerlogo} alt='' style={{marginTop: '24px'}}/>
              </div>

        </div>
        <div>
          <h1 style={{fontSize: '40px', fontWeight: '600', fontFamily: 'sans-serif', textAlign: 'center', marginTop: '6px'}}>Checkout our Recently</h1>
          <h1 style={{fontSize: '40px', fontWeight: '600', fontFamily: 'sans-serif', textAlign: 'center', marginTop: '-20px'}}>Completed Projects</h1>

        </div>
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <div><img src= {Recentimg} alt= 'recentPro' /></div>
        </div>

    </div>
)
export default Portfolio;