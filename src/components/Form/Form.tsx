import { Container, ContainerSucces } from './styles';
import { useForm, ValidationError } from '@formspree/react';
import { toast, ToastContainer } from 'react-toastify';
import ReCAPTCHA from 'react-google-recaptcha';
import { useEffect, useState } from 'react';
import validator from 'validator';

declare const process: {
  env: {
    REACT_APP_RECAPTCHA_SITE_KEY?: string;
  };
};

export function Form() {
  const [isVerifying, setIsVerifying] = useState(false);
  const [state, handleSubmit] = useForm('mbgoveyw');
  const [validEmail, setValidEmail] = useState(false);
  const [isHuman, setIsHuman] = useState(false);
  const [message, setMessage] = useState('');

  function verifyEmail(email: string) {
    setValidEmail(validator.isEmail(email));
  }

  useEffect(() => {
    if (state.succeeded) {
      toast.success('Email successfully sent!', {
        position: toast.POSITION.BOTTOM_LEFT,
        pauseOnFocusLoss: false,
        closeOnClick: true,
        hideProgressBar: false,
        toastId: 'succeeded',
      });
    }
  }, [state.succeeded]);

  if (state.succeeded) {
    return (
      <ContainerSucces>
        <h3>Thanks for getting in touch!</h3>
        <button
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          Back to the top
        </button>
        <ToastContainer />
      </ContainerSucces>
    );
  }

  return (
    <Container>
      <h2>Let's Connect</h2>
      <p>
        Have an opportunity, collaboration, or just want to talk?
        Feel free to reach out. I'd love to hear from you!
      </p>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          id="email"
          type="email"
          name="email"
          onChange={(e) => verifyEmail(e.target.value)}
          required
        />
        <ValidationError prefix="Email" field="email" errors={state.errors} />

        <textarea
          required
          placeholder="Send a message to get started."
          id="message"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <ValidationError prefix="Message" field="message" errors={state.errors} />

        <ReCAPTCHA
          sitekey={process.env.REACT_APP_RECAPTCHA_SITE_KEY || ""}
          onChange={async (token) => {
            setIsHuman(false);

            if (!token) return;

            setIsVerifying(true);

            try {
              const res = await fetch("/api/verify-recaptcha", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ token }),
              });

              const data = await res.json();

              if (data.success) {
                setIsHuman(true);
              } else {
                toast.error("Bot verification failed. Please try again.");
              }
            } catch {
              toast.error("reCAPTCHA verification failed.");
            } finally {
              setIsVerifying(false);
            }
          }}
          onExpired={() => setIsHuman(false)}
          onErrored={() => setIsHuman(false)}
        />

        <button
          type="submit"
          disabled={state.submitting || !validEmail || !message || !isHuman || isVerifying}
        >
          Submit
        </button>
      </form>
      <ToastContainer />
    </Container>
  );
}