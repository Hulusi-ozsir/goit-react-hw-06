import { useDispatch } from "react-redux";
import { deleteContact } from "../../redux/contactsSlice";
import css from "./Contact.module.css";
export default function Contact({ contact }) {
  const dispatch = useDispatch();
  return (
    <li className={css.item}>
      <span className={css.text}>
        {contact.name} - {contact.number}{" "}
      </span>
      <button
        className={css.delete}
        onClick={() => dispatch(deleteContact(contact.id))}
      >
        Sil
      </button>
    </li>
  );
}