import { useState } from 'react'
import FirstName from './formFieldsComponent/FirstName';
import LastName from './formFieldsComponent/LastName';
import Email from './formFieldsComponent/Email';
import PhoneNumber from './formFieldsComponent/PhoneNumber';
import HomeAddress from './formFieldsComponent/HomeAddress';
import './css/App.css'

function App() {
  // const [count, setCount] = useState(0)

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <section id="dataCapture">
          <h1> Open Door </h1>
          <p>Welcome to New Convenant church we are happy for you to join us. </p>

        <form onSubmit={handleSubmit} autocomplete="off">

          <fieldset>
            <label htmlFor='title'>Select Title</label>
            <select id='title' name='title'>
              <option value='mr'>MR</option>
              <option value='mrs'>MRS</option>
              <option value='miss'>Miss</option>
            </select>

            <legend><span className='number'>1</span>Names</legend>
            <div className='flexContainer'>
              <FirstName />
              <LastName />
            </div>
          </fieldset>

          <fieldset>
            <legend><span className='number'>2</span>Contact</legend>
            <div className='flexContainer'>
              <Email />
              <PhoneNumber />
              {/* <HomeAddress /> */}
            </div>
          </fieldset>

          <button type='submit'>Sumbit</button>
        </form>
      </section >
    </>
  )
}

export default App
