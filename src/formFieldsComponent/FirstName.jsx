import { useState } from 'react';

function FirstName() {
    const [formData, setFormData] = useState({ firstName: '' });
    const [errors, setErrors] = useState({});

    const validateNames = (data) => {
        const newErrors = {};
        // Allows letters, accents, spaces, hyphens, and apostrophes
        const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s\-']+$/;

        if (!data.firstName.trim()) {
            newErrors.firstName = 'First name is required.';
        } else if (data.firstName.trim().length < 2) {
            newErrors.firstName = 'First name must be at least 2 characters.';
        } else if (!nameRegex.test(data.firstName.trim())) {
            newErrors.firstName = 'First name contains invalid characters.';
        }

        return newErrors;
    };

    const handleFirstNameChange = (e) => {
        setFormData((prev) => ({ ...prev, firstName: e.target.value }))

        const validationErrors = validateNames(formData);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            console.log('Form is valid! Submitting:', formData);
        }
    };

    return (
        <div className='flxItem'>
            <label htmlFor='fname'>First Name: </label> <span className="validationError">{errors.firstName}</span>
            <input
                type='text'
                placeholder='Enter first name'
                id='fname'
                name='fname'
                title="Please enter a valid first name (letters, spaces, hyphens, or apostrophes only)"
                onChange={(e) => handleFirstNameChange(e)}
                onBlur={(e) => handleFirstNameChange(e)}
                autocomplete="nope"
                required
            />
        </div>
    )
}
export default FirstName