import React, { useState } from 'react';

const App = () => {
  const [fullName, setFullName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const firstName = e.target.firstName.value.trim();
    const lastName = e.target.lastName.value.trim();
    setFullName(`${firstName} ${lastName}`);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Full Name Display</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="firstName">First Name: </label>
          <input
            type="text"
            name="firstName"
            id="firstName"
            required
          />
        </div>
        <div style={{ marginTop: '8px' }}>
          <label htmlFor="lastName">Last Name: </label>
          <input
            type="text"
            name="lastName"
            id="lastName"
            required
          />
        </div>
        <div style={{ marginTop: '8px' }}>
          <button type="submit">Submit</button>
        </div>
      </form>

      {fullName && (
        <p style={{ marginTop: '20px' }}>
          Full Name: {fullName}
        </p>
      )}
    </div>
  );
};

export default App;
