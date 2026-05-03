import type { CSSProperties, Dispatch, SetStateAction } from 'react';
import { useState } from 'react';

interface CreateUserFormProps {
  setUserWasCreated: Dispatch<SetStateAction<boolean>>;
}

function CreateUserForm({ setUserWasCreated }: CreateUserFormProps) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const [apiError, setApiError] = useState<string | null>(null);

    // 🔐 Password validation rules
    const validations = [
      {
        message: 'Password must be at least 10 characters long',
        valid: password.length >= 10,
      },
      {
        message: 'Password must be at most 24 characters long',
        valid: password.length <= 24,
      },
      {
        message: 'Password cannot contain spaces',
        valid: !/\s/.test(password),
      },
      {
        message: 'Password must contain at least one number',
        valid: /\d/.test(password),
      },
      {
        message: 'Password must contain at least one uppercase letter',
        valid: /[A-Z]/.test(password),
      },
      {
        message: 'Password must contain at least one lowercase letter',
        valid: /[a-z]/.test(password),
      },
    ];

    const isPasswordValid = validations.every((v) => v.valid);

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();

      setApiError(null);

   
      if (!username || !isPasswordValid) return;

      try {
        const response = await fetch(
          'https://api.challenge.hennge.com/password-validation-challenge-api/001/challenge-signup',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhdWQiOlsiYWxmaXlhc2FsYWh1ZGVlbjk3QGdtYWlsLmNvbSJdLCJpc3MiOiJoZW5uZ2UtYWRtaXNzaW9uLWNoYWxsZW5nZSIsInN1YiI6ImNoYWxsZW5nZSJ9.rIjTebOPz5YYuHLO5b37stzw4ATYp8pJmb3_2bRbVyU', // 🔥 replace this
            },
            body: JSON.stringify({
              username,
              password,
            }),
          }
        );

        if (response.ok) {
          setUserWasCreated(true);
          return;
        }

       
        if (response.status === 401 || response.status === 403) {
          setApiError('Not authenticated to access this resource.');
          return;
        }

        const data = await response.json();

        if (
           response.status === 422 &&
            data?.errors &&
            data.errors.includes('not_allowed')
        ) {
          setApiError(
            'Sorry, the entered password is not allowed, please try a different one.'
          );
    
          return;
        }

     
        if (response.status >= 500) {
          setApiError('Something went wrong, please try again.');
          return;
        }

        setApiError('Something went wrong, please try again.');
      } catch (error) {
        setApiError('Something went wrong, please try again.');
      }
    };
  return (
    <div style={formWrapper}>
      <form style={form} onSubmit={handleSubmit}>
      
        <label htmlFor="username" style={formLabel}>Username</label>
        <input id="username"
          name="username"
          style={formInput}
          value={username}
          onChange={(e) => setUsername(e.target.value)} />

        <label htmlFor="password" style={formLabel}>Password</label>
        <input id="password"
          name="password"
          type="password"
          style={formInput}
          value={password}
          onChange={(e) => setPassword(e.target.value)} />

    
        <ul>
          {validations
            .filter((v) => !v.valid)
            .map((v, index) => (
              <li key={index}>{v.message}</li>
            ))}
        </ul>

    
        {apiError && <p>{apiError}</p>}

        <button style={formButton} type="submit">
          Create User
        </button>
      </form>
    </div>
  );
}


export { CreateUserForm };

const formWrapper: CSSProperties = {
  maxWidth: '500px',
  width: '80%',
  backgroundColor: '#efeef5',
  padding: '24px',
  borderRadius: '8px',
};

const form: CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
};

const formLabel: CSSProperties = {
  fontWeight: 700,
};

const formInput: CSSProperties = {
  outline: 'none',
  padding: '8px 16px',
  height: '40px',
  fontSize: '14px',
  backgroundColor: '#f8f7fa',
  border: '1px solid rgba(0, 0, 0, 0.12)',
  borderRadius: '4px',
};

const formButton: CSSProperties = {
  outline: 'none',
  borderRadius: '4px',
  border: '1px solid rgba(0, 0, 0, 0.12)',
  backgroundColor: '#7135d2',
  color: 'white',
  fontSize: '16px',
  fontWeight: 500,
  height: '40px',
  padding: '0 8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: '8px',
  alignSelf: 'flex-end',
  cursor: 'pointer',
};
