import backMission from './images/mission.png'
import MissionIcon from './images/missionico.png'
import VissionIcon1 from './images/visionIcon.png'
import VissionIcon2 from './images/vision.png'

const Mission = () => (
    <div className="mission" id='blog' style={{marginTop: '60px'}}>
        <div style={{width: '1283px', backgroundImage: `url(${backMission})`, height: '669px', marginTop: '70px', margin: 'auto'}}>
            <div style={{display: 'flex'}}>
                <div>
                    <div style={{display: 'flex', gap: '20px'}}>
                        <div>
                          <img src= {MissionIcon} alt= 'OurMission' style={{marginTop: '76px', marginLeft: '145px'}} />
                        </div>
                        <div style={{ marginTop: '64px'}}>
                            <div className='heading'>
                            <h2 style={{fontSize: '25px', fontWeight: '600', fontFamily: 'sans-serif', color: 'rgba(255, 255, 255, 1)'}}>Our Missions</h2>
                            </div>
                            <div className='para'>
                                <p style={{fontSize: '15px', fontWeight: '600', fontFamily: 'sans-serif', color: 'rgba(255, 255, 255, 1)'}}>Lorem ipsum is simply free</p>
                                <p style={{fontSize: '15px', fontWeight: '600', fontFamily: 'sans-serif', color: 'rgba(255, 255, 255, 1)'}}>dolor sit amet</p>
                            </div>
                            <div className='divider'>
                              <hr style={{borderTop: '2px solid rgba(217, 217, 217, 1)'}}/>

                            </div>
                        </div>

                    </div>
                    <div style={{display: 'flex', gap: '20px'}}>
                        <div>
                          <img src= {VissionIcon1} alt= 'OurVission' style={{marginTop: '55px', marginLeft: '145px'}} />
                        </div>
                        <div style={{ marginTop: '46px'}}>
                            <div className='heading'>
                              <h2 style={{fontSize: '25px', fontWeight: '600', fontFamily: 'sans-serif', color: 'rgba(255, 255, 255, 1)'}}>Our Visions</h2>
                            </div>
                            <div className='para'>
                                <p style={{fontSize: '15px', fontWeight: '600', fontFamily: 'sans-serif', color: 'rgba(255, 255, 255, 1)'}}>Lorem ipsum is simply free</p>
                                <p style={{fontSize: '15px', fontWeight: '600', fontFamily: 'sans-serif', color: 'rgba(255, 255, 255, 1)'}}>dolor sit amet</p>

                            </div>
                            <div className='divider'>
                                <hr style={{borderTop: '2px solid rgba(217, 217, 217, 1)'}}/>

                            </div>
                        </div>

                    </div>
                    <div style={{display: 'flex', gap: '20px'}}>
                        <div>
                          <img src= {VissionIcon2} alt= 'OurVission2' style={{marginTop: '79px', marginLeft: '145px'}} />
                        </div>
                        <div style={{ marginTop: '64px'}}>
                            <div className='heading'>
                            <h2 style={{fontSize: '25px', fontWeight: '600', fontFamily: 'sans-serif', color: 'rgba(255, 255, 255, 1)'}}>Our Visions</h2>
                            </div>
                            <div className='para'>
                                <p style={{fontSize: '15px', fontWeight: '600', fontFamily: 'sans-serif', color: 'rgba(255, 255, 255, 1)'}}>Lorem ipsum is simply free</p>
                                <p style={{fontSize: '15px', fontWeight: '600', fontFamily: 'sans-serif', color: 'rgba(255, 255, 255, 1)'}}>dolor sit amet</p>
                            </div>
                            <div className='divider'>
                                <hr style={{borderTop: '2px solid rgba(217, 217, 217, 1)'}}/>
                                
                            </div>
                        </div>

                    </div>

                </div>
                <div className='emptydiv'>

                </div>

            </div>

        </div>

    </div>

)
export default Mission;