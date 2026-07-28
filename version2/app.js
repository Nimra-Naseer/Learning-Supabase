const supabaseCliet = supabase.createClient("https://daonndrbvgixndvhawey.supabase.co"
    ,"sb_publishable_BmnngYnPuhEFCnCw2HICpw_fKPahIpP")
     async function SignUp(event) {
        event.preventDefault();
        
  const fullNameInput = document.querySelector("#full-name-input");
  const emailInput = document.querySelector("#email-input");
  const passwordInput = document.querySelector("#password-input");
  
        const obj= {
            email:emailInput.value ,
            password: "passwordInput.value",
            options:{
                data:{
                    name:"Nimra"
                }
            }
        }
        await supabaseCliet.auth.SignUp(obj)
    }
    SignUp()