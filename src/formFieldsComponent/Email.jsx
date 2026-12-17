import { useState } from 'react';

function Email() {
    const [formData, setFormData] = useState({ email: '' });
    const [errors, setErrors] = useState({});

    const validateEmail = (data) => {
        const newErrors = {};
        // No spaces/extra @ symbols, a non-empty local part, an @, a domain name, a dot, and a top-level domain of at least 2 characters.
        const nameRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (!data.email.trim()) {
            newErrors.email = 'Email is required.';
        } else if (!nameRegex.test(data.email.trim())) {
            newErrors.email = 'Email contains invalid or missing valid characters.';
        }

        return newErrors;
    };

    const handleEmailChange = (e) => {
        setFormData((prev) => ({ ...prev, email: e.target.value }))

        const validationErrors = validateEmail(formData);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            console.log('Form is valid! Submitting:', formData);
        }
    };

    return (
        <div className='flxItem'>
            <label htmlFor='email'>Email: </label><span className="validationError">{errors.email}</span>
            <input
                type='email'
                pattern='^[^\s@]+@[^\s@]+\.[^\s@]{2,}$'
                placeholder='Enter email'
                id='email'
                required
                autocomplete="nope"
                onChange={(e) => handleEmailChange(e)}
                onBlur={(e) => handleEmailChange(e)}
            />
        </div>
    )
}
export default Email