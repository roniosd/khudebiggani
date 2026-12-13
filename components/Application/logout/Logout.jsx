import { logout } from "@/reducer/AuthReducer";
import { READER_SIGNIN } from "@/routes/ReaderRoute";
import axios from "axios";
import { IoLogOut } from "react-icons/io5"; 
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

export const Logout = ({ iconclass, className }) => {
  const dispatch = useDispatch();
  const onSubmit = async () => {
    try {
      const { data } = await axios.post("/api/auth/logout", {token:'access_token'});
      if (!data.success) throw new Error(data.message);

      toast.success(data.message || "Success!");
      dispatch(logout());
      window.location.href = READER_SIGNIN;
    } catch (err) {
      toast.error(err?.message || "Errrrr!");
    }
  };
  return (
    <button
      onClick={onSubmit}
      className={className || "link customer-manu-button cursor-pointer"}
    >
      <IoLogOut className={iconclass || ""} /> Log out
    </button>
  );
};
