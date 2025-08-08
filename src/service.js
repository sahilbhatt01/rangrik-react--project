import sparshimg from './images/sparsh.png'
import bulblogo from './images/bulb.png'
import waterMark from './images/watermark.png'




  const serviceStyle = {
    topDiv: {
    backgroundColor: 'rgba(150, 230, 118, 0.1)',
  },
    servDiv: {
    display: 'flex',
    justifyContent: 'center',
    },
    fontStyle: {
      fontWeight: '600px',
      fontSize: '80px',
      marginBottom: '5px',
      marginTop: '5px',
      fontFamily: 'sans-serif'
    },
    buttonDiv: {
      display:'flex',
      gap: '52px',
      marginTop: '85px',
      position: 'relative'
    },
    headingStyle: {
      marginTop: '121px',

    },
    bulbimg: {
      marginTop: '82px'
    },
    blurDiv: {
        backgroundColor: 'white',
        height: '70px',
        width: '100%',
        opacity: '0.8',
        marginTop: '-18px',
        filter: 'blur(2px)'

    }
    
  }
  const buttonStyle = {
    backgrouondColor: 'rgba(103, 189, 69, 1)',
    backgroundImage: 'linear-gradient(to left, rgba(103, 189, 69, 1), rgba(135, 242, 92, 1), rgba(132, 237, 90, 1))',
    width: '225px',
    height: '68px',
    color: 'rgba(255, 255, 255, 1)',
    border: 'none'
  }
  const Button = ({ text, style }) => (
    <button style={style}>
      {text}
    </button>
  )

const Services = () => (
<div className='Services'  style={serviceStyle.topDiv}>
    <div style ={serviceStyle.servDiv}>
    <div>
      <div style={serviceStyle.headingStyle}>
        <h1 style={serviceStyle.fontStyle}>Our Services</h1>
        <h1 style={serviceStyle.fontStyle}>Built Specifically</h1>
        <h1 style={serviceStyle.fontStyle}>For Business</h1>
      </div>
      <div style={serviceStyle.buttonDiv}>
        <Button text='Explore Now' style={buttonStyle}></Button>
        <Button text='Get Started' style={buttonStyle}></Button>
      </div>
    </div>
    <div>
      <img src={bulblogo} alt='bulbLogo' style={serviceStyle.bulbimg}/> 
    </div>
    <div>
      <img src={sparshimg} alt='sparshimg' style={{position: 'relative'}}/>

    </div>
    </div>
  <img src={waterMark} alt='waterMark' style={{display:'block', marginLeft: 'auto', marginRight: 'auto', marginTop: '-200px'}}/>
  <div style={serviceStyle.blurDiv}></div>
</div>
)
export default Services;