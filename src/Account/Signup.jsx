import React, { useState } from 'react';
import InpLable from '../MiniParts/inpLable.jsx';
import { useNavigate } from 'react-router-dom';
import H2Styles from '../MiniParts/H2Styles';
import InputStyle from '../MiniParts/InputStyles.jsx';
import BTNstyles from '../MiniParts/BTNstyles.jsx';
import { ID } from 'appwrite';
import { account } from '../Auth/Config.js';
import { Toaster, toast } from 'sonner';
import * as yup from "yup"
import { Formik } from 'formik';
// import { LoaderIcon } from 'react-hot-toast';


function SignUp() {
  let [name, saveName] = useState('')
  let [email, saveEmail] = useState('')
  let [pass, savePass] = useState('')

  let navigate = useNavigate()

const validationSchema = yup.object({
  name:yup.string().required("User must have name!"),
  email:yup.string().email("Filling it is must!"),
  pass:yup.string().min(8,"Must be atleast 8 characters!").required("User must have a password!")
});

const initVal = {
  name:'',
  email:'',
  pass:''
}

const submitFun = ()=>{
  try {
    
    toast.success("Form submitted!")
  } catch (error) {
    console.log(error);
    
    toast.error("Something went wrong! Try again.")
  }
}

const [loading, setloading] = useState(false)
  return (
    <div className='min-h-screen flex flex-col items-center justify-center'>
      <Toaster position='top-center' richColors />

      <Formik
      initialValues={initVal}
      validationSchema={validationSchema}
      onSubmit={submitFun()}
      >
      <form
      
      onSubmit={(a)=> a.preventDefault()}
       className="
          flex flex-col max-w-[480px] w-full 
          border border-zinc-800 rounded-lg 
          py-8 px-6 
          bg-zinc-800 text-white 
          shadow-lg shadow-black/40
          transition-all duration-300 ease-in-out 
          hover:shadow-xl hover:scale-[1.01]
        " >

        <H2Styles h2Texts={"Create your account"} />

        <InpLable labelName={"Name"} labelFor="name" />
        <InputStyle inpID="name"
          inpName={"name"} inpType={"text"} inpPlaceHolder={"Enter name"}
          inVal={name} handleEvent={(a) => saveName(a.target.value)} />
          

        <InpLable labelName={"Email"} labelFor={"email"} />
        <InputStyle inpID={"email"}
          inVal={email} handleEvent={(e) => saveEmail(e.target.value)}
          inpName={"email"} inpType={"email"} inpPlaceHolder={"Enter email"} />
        

        <InpLable labelFor={"password"} labelName={"Password"} />
        <InputStyle inpID={"password"}
          inVal={pass} handleEvent={(p) => savePass(p.target.value)}
          inpName={"password"} inpType={"password"} inpPlaceHolder={"Enter password"} />


        <BTNstyles
          callFun={async () => {
            if (!email || !pass || !name) {
              toast.warning("Fill the form properly.")
            } else {
              try {
                let theUser = await account.create(
                  ID.unique(),
                  email,
                  pass,
                  name
                );

                if (theUser) {
                  toast.success("Account created successfully!");
                  console.log("User created:", theUser);
                  console.log("Navigating to login page...");
                  
                  navigate("/login");
                }
              } catch (error) {
                console.error("Appwrite signup error:", error);
                toast.error(error.message || "Something went wrong");
              }
              setloading(true)
            }
            // setloading(true)
          }}

          btnText={ "Signin →"} />

        <p className='my-2 mx-auto w-full text-amber-100 text-center text-sm  '>Already have account?
          <span onClick={() => navigate("/login")} className='underline cursor-pointer ml-2 text-amber-400 transition-colors duration-300 hover:text-amber-300'>Login Now</span>

        </p>
      </form>
      </Formik>
    </div>
  )
}

export default SignUp
