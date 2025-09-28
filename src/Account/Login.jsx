import React, { useState } from 'react';
import InputStyle from '../MiniParts/InputStyles';
import BTNstyles from '../MiniParts/BTNstyles';
import H2Styles from '../MiniParts/H2Styles';
import InpLable from '../MiniParts/inpLable';
import { useNavigate } from 'react-router-dom';
import { account } from '../Auth/Config';
import { toast } from 'sonner';
import { Formik } from 'formik';
import * as yup from 'yup';
import { LoaderIcon } from 'react-hot-toast';

function Login() {
  let [email, saveEmail] = useState('');
  let [pass, savePass] = useState('');

  const validationSchema = yup.object({
    email:yup.string().required("Enter correct email!"),
    password:yup.string().required("Enter correct password!")
  });

  const [loading, setloading] = useState(false)

  let Navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <Formik
      validationSchema={validationSchema}
      >
      <form
        className="
          flex flex-col max-w-[480px] w-full 
          border border-zinc-700 rounded-lg 
          py-8 px-6 
          bg-zinc-800 text-white 
          shadow-lg shadow-black/40
          transition-all duration-300 ease-in-out 
          hover:shadow-xl hover:scale-[1.01]
        "
      >
        <H2Styles h2Texts={"Login Form!"} />

        <InpLable labelName={"Email"} labelFor={"email"} />
        <InputStyle
          inVal={email}
          handleEvent={(e) => saveEmail(e.target.value)}
          inpName={"email"}
          inpType={"email"}
          inpPlaceHolder={"Enter email"}
        />
    

        <InpLable labelFor={"password"} labelName={"Password"} />
        <InputStyle
          inVal={pass}
          handleEvent={(p) => savePass(p.target.value)}
          inpName={"password"}
          inpType={"password"}
          inpPlaceHolder={"Enter password"}
        />
        
        <BTNstyles
          callFun={async () => {
            if (!email || !pass) {
              toast.warning("Fill the fields.");
            } else {
              try {
                let theUser = await account.createEmailPasswordSession(
                  email,
                  pass
                );
                if (theUser) {
                  toast.success("Logged in Success.");
                  console.log(theUser);
                  console.log("Navigating to home page...");

                  Navigate("/");
                }
              } catch (error) {
                toast.error("Something went wrong!", error.message);
                console.error("Console: Something went wrong!", error);
              }
            }
            setloading(true)
          }}
          btnText={"Login →"}
        />

        <p className="my-3 mx-auto w-full text-sm text-zinc-300 text-center">
          Don't have an account?{" "}
          <span
            onClick={() => Navigate("/signup")}
            className="underline cursor-pointer text-amber-400 transition-colors duration-300 hover:text-amber-300"
          >
            Signup Now
          </span>
        </p>
      </form>
      </Formik>
    </div>
  );
}

export default Login;
