import { useRef } from "react"
import OTPForm from "./OTPForm"


const OTP = () => {
  const onSubmit = (otp: string) => {
    console.log("Submitted OTP:", otp);
  }
  return (
    <div>
      <OTPForm onSubmit={onSubmit} />
    </div>
  )
}

export default OTP