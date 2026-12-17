import { useState } from 'react';

function PhoneNumber() {
    const [formData, setFormData] = useState({ firstName: '' });
    const [errors, setErrors] = useState({});

    // const validateNames = (data) => {
    //     const newErrors = {};
    // const cleaned = data.replace(/[\s()-]/g, "");
   
    // ukPhoneRegex.test(cleaned);
    //     // UK numbers commonly appear as 07xxx xxxxxx (mobiles), 01xxx xxxxxx or 02x xxxx xxxx (landlines), or in international format (+44 / 0044).
    //      const ukPhoneRegex = /^(?:\+44|0044|0)(?:7\d{9}|[12389]\d{8,9})$/;

    //     if (!data.firstName.trim()) {
    //         newErrors.firstName = 'First name is required.';
    //     } else if (data.firstName.trim().length < 2) {
    //         newErrors.firstName = 'First name must be at least 2 characters.';
    //     } else if (!nameRegex.test(data.firstName.trim())) {
    //         newErrors.firstName = 'First name contains invalid characters.';
    //     }

    //     return newErrors;
    // };

    // const handleFirstNameChange = (e) => {
    //     setFormData((prev) => ({ ...prev, firstName: e.target.value }))

    //     const validationErrors = validateNames(formData);
    //     setErrors(validationErrors);

    //     if (Object.keys(validationErrors).length === 0) {
    //         console.log('Form is valid! Submitting:', formData);
    //     }
    // };

    return (
        <div className='flxItem'>
            <label htmlFor='phoneNumber'>Phone Number: </label>
            <input
                type='tel'
                placeholder='Enter phone number'
                id='phoneNumber'
                autocomplete="nope" />
        </div>
    )
}
export default PhoneNumber