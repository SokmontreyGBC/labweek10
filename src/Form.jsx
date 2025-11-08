export default function Form({ onSubmit, onChange, value }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(value);
    };

    const handleChange = (e) => {
        onChange({ ...value, [e.target.name]: e.target.value });
    };

    return (
        <div className="form-container">
            <h1>Data Entry Form</h1>
            <form className="data-form" onSubmit={handleSubmit}>
                <div className="row">
                    <div className="input-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Enter email"
                            value={value.email}
                            name="email"
                            onChange={handleChange}
                        />
                    </div>
                    <div className="input-group">
                        <label>Name</label>
                        <input
                            type="text"
                            placeholder="Full Name"
                            value={value.fullName}
                            name="fullName"
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="input-group">
                    <label>Address</label>
                    <input
                        type="text"
                        placeholder="1234 Main St"
                        value={value.address}
                        name="address"
                        onChange={handleChange}
                    />
                </div>

                <div className="input-group">
                    <label>Address 2</label>
                    <input
                        type="text"
                        placeholder="Apartment, studio, or floor"
                        value={value.address2}
                        name="address2"
                        onChange={handleChange}
                    />
                </div>

                <div className="row">
                    <div className="input-group">
                        <label>City</label>
                        <input
                            type="text"
                            value={value.city}
                            name="city"
                            onChange={handleChange}
                        />
                    </div>
                    <div className="input-group">
                        <label>Province</label>
                        <select
                            value={value.province}
                            onChange={handleChange}
                            name="province"
                        >
                            <option>Choose...</option>
                            <option>Alberta</option>
                            <option>British Columbia</option>
                            <option>Manitoba</option>
                            <option>New Brunswick</option>
                            <option>Newfoundland and Labrador</option>
                            <option>Nova Scotia</option>
                            <option>Ontario</option>
                            <option>Prince Edward Island</option>
                            <option>Quebec</option>
                            <option>Saskatchewan</option>
                        </select>
                    </div>
                    <div className="input-group">
                        <label>Postal Code</label>
                        <input
                            type="text"
                            value={value.postalCode}
                            name="postalCode"
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="checkbox-group">
                    <input
                        type="checkbox"
                        id="terms"
                        value={value.terms}
                        name="terms"
                        onChange={handleChange}
                    />
                    <label htmlFor="terms">Agree Terms & Condition?</label>
                </div>

                <button type="submit" className="submit-btn">
                    Submit
                </button>
            </form>
        </div>
    );
}
