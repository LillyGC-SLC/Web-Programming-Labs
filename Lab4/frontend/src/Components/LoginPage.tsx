import useAuthForm from "../hooks/useAuthForm";
import FormComponent from "./FormComponent";

export default function LoginPage() {
  const auth = useAuthForm("login");
  return (
    <div>
      <FormComponent {...auth} currentPage="login" nextPage="register" />
    </div>
  );
}
