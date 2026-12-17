import { useState } from 'react';

function LastName() {
    const [formData, setFormData] = useState({ lastName: '' });
    const [errors, setErrors] = useState({});

    const validateNames = (data) => {
        const newErrors = {};
        // Allows letters, accents, spaces, hyphens, and apostrophes
        const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s\-']+$/;


        if (!data.lastName.trim()) {
            newErrors.lastName = 'Last name is required.';
        } else if (data.lastName.trim().length < 2) {
            newErrors.lastName = 'Last name must be at least 2 characters.';
        } else if (!nameRegex.test(data.lastName.trim())) {
            newErrors.lastName = 'Last name contains invalid characters.';
        }

        return newErrors;
    };

    const handleLastNameChange = (e) => {
        setFormData((prev) => ({ ...prev, lastName: e.target.value }))

        const validationErrors = validateNames(formData);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            console.log('Form is valid! Submitting:', formData);
        }
    };

    return (
        <div className='flxItem'>

            <label htmlFor='lname'>Last Name: </label> <span className="validationError">{errors.lastName}</span>
            <input
                type='text'
                placeholder='Enter last name'
                id='lname'
                name='lname'
                onChange={(e) => handleLastNameChange(e)}
                onBlur={(e) => handleLastNameChange(e)}
                autocomplete="nope"
                required
            />
        </div>
    )
}
export default LastName