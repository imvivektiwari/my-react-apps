import { useEffect, useRef, useState } from 'react';
import './otp.css'
interface OTPProps {
    onSubmit: (otp: string) => void;
    length?: number;
}
const OTPForm = ({ onSubmit, length = 4 }: OTPProps) => {
    const [otpInputs, setOtpInputs] = useState<string[]>(Array(length).fill(""));
    const refArr = useRef<any[]>([]);


    useEffect(() => {
        // Focus on the first input when the component mounts
        refArr.current[0]?.focus();
    }, []);

    const handleChange = (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
        let value = event.target.value;
        
        if (isNaN(Number(value))) {
            return; // Only allow numeric input
        }

        value = value.slice(-1)?.trim(); // Ensure only the last character is taken if multiple characters are entered
        console.log("Input value changed:", index, value);
        const newOtpInputs = [...otpInputs];
        newOtpInputs[index] = value;
        setOtpInputs(newOtpInputs);

        if(value && index < length - 1){
            refArr.current[index + 1]?.focus(); // Focus on the next input after change
        }
    }

    const handleKeyDown = (index: number, event: any) => {
        if (event.key === "Backspace" && event?.target?.value === "") {
              refArr.current[index - 1]?.focus(); // Focus on the previous input if backspace is pressed and current input is empty
        }

    };

    const otpString = otpInputs.join('')

    return (
        <div>
            <div className="otp-inputs">
                {otpInputs.map((value, index) => {
                    return (
                        <input
                            key={index}
                            type="text"
                            // maxLength={1}
                            value={value}
                            onChange={(event) => handleChange(index, event)}
                            ref={(element) => { refArr.current[index] = element; }}
                            onKeyDown={(event) => handleKeyDown(index, event)}
                        />
                    )
                })}
            </div>
            <button onClick={() => onSubmit(otpString)} disabled={otpString.length !== length}>
                Submit
            </button>
        </div>
    )
}

export default OTPForm;
