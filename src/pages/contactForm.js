import React, { useState } from 'react'

const ContactForm = (props) => {
    const initialState = {
        fullName: '',
        email: '',
        tel: ''
    }

const [formData, setFormData] = useState(initialState)
const onChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }
  const onSubmit = (e) => {
    e.preventDefault()
  }
  const {fullName, email, tel} = formData 
  return (
    <div className="ContactForm" style={{backgroundColor: 'rgba(150, 230, 118, 0.1)', marginBottom: '-78px' }}>
        <form onSubmit={onSubmit}>
            <div style={{height: '60px', width: '700px', margin: 'auto', paddingTop: '43px'}}>
                <label htmlFor='fullName' style={{color: 'rgb(12, 12, 12)', fontSize: '25px', fontWeight: '700', fontFamily: 'sans-serif'}}>Name : </label>
                <input type='text' id='fullName' name='fullName' placeholder='Enter your Name' value={fullName} onChange={onChange} style={{color: 'rgba(131, 129, 129, 1)', backgroundColor: 'rgba(150, 230, 118, 0.0)', width: '300px', fontWeight: '600', fontSize: '20px', float: 'right'}} />
            </div>
            <div style={{height: '60px', width: '700px', margin: 'auto'}}>
                <label htmlFor='email' style={{color: 'rgb(12, 12, 12)', fontSize: '25px', fontWeight: '700', fontFamily: 'sans-serif'}}>E-mail : </label>
                <input type='email' id='email' name='email' placeholder='Enter your email' value={email} onChange={onChange} style={{color: 'rgba(131, 129, 129, 1)', backgroundColor: 'rgba(150, 230, 118, 0.0)', width: '300px', fontWeight: '600', fontSize: '20px', float: 'right'}} />
            </div>
            <div style={{height: '60px', width: '700px', margin: 'auto'}}>
                <label htmlFor='phone' style={{color: 'rgb(12, 12, 12)', fontSize: '25px', fontWeight: '700', fontFamily: 'sans-serif'}}>Phone Number : </label>
                <input type='tel' id='phone' name='phone' placeholder='Enter your phone number' value={tel} onChange={onChange} style={{color: 'rgba(131, 129, 129, 1)', backgroundColor: 'rgba(150, 230, 118, 0.0)', borderColor: 'none', width: '300px', fontWeight: '600', fontSize: '20px', float: 'right'}} />
            </div>
            <div style={{height: '60px', width: '700px', display: 'flex', justifyContent: 'center', margin: 'auto'}}>
                <button type='submit' style={{backgroundImage: 'linear-gradient(to left, rgba(103, 189, 69, 1), rgba(135, 242, 92, 1), rgba(132, 237, 90, 1))', border: 'none', height: '60px', width: '180px', fontWeight: '600', fontSize: '20px'}}>Submit</button>
            </div>
        </form>
    </div>
  )
}
export default ContactForm;