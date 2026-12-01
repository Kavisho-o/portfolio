import { Container } from "./styles";
import emailIcon from "../../assets/email-icon.svg";
import phoneIcon from "../../assets/phone-icon.svg"
import { Form } from "../Form/Form";


export function Contact(){

  return(
    <Container id="contact">
      <header>
        <h2>Contact</h2>
        <p>Whether it's Discussing DSA problems or Mathematical concepts or building powerful AI applications — I'm all ears!</p>
        <p>Contact me now!</p>
      </header>
      <div className="contacts">
        <div>
        <a href="mailto:kavi.g167@gmail.com"><img src={emailIcon} alt="Email" /></a> 
          <a href="mailto:kavi.g167@gmail.com">kavi.g167@gmail.com</a>
        </div>
        <div>
        <a href="tel:+919634563653"><img src={phoneIcon} alt="Phone No" /></a>
          <a href="tel:+919634563653">(+91) 9634564653</a>
        </div>  
      </div>
      <Form></Form>
    </Container>
  )
}