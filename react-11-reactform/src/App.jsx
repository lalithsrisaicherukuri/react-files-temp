import "./App.css";
import { useForm } from "react-hook-form";

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors,isSubmitting },
  } = useForm();



  async function onSubmit(data) {

    await new Promise((resolve)=>setTimeout(resolve,5000));
    console.log("Submitting the form", data);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>FirstName :</label>
        <input 
        className={errors.firstName?'input-error':""}
        {...register('firstName',
           { required: true,
            minLength:{value:3,message:'Min length at least 3'},
            maxLength:{value:6,message:'Max lenght at most 6'}
            })} />
            {errors.firstName&&<p>{errors.firstName.message}</p>}
      </div>
      <br />
      <div>
        <label>MiddleName :</label>
        <input {...register("middleName")} />
      </div>
      <br />
      <div>
        <label>LastName :</label>
        <input {...register("lastName")} />
      </div>
      <br />
      <input type="submit" disabled={isSubmitting}
      value = {isSubmitting? "Submitting":"Submit"}/>
    </form>
  );
}

export default App;
