import { useDispatch, useSelector } from "react-redux";
import { addContact, selectContacts } from "../../redux/contactsSlice";
import css from "./ContactForm.module.css";

export default function ContactForm() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const number = form.number.value.trim();

    if (!name || !number) return;

    if (contacts.find((c) => c.name.toLowerCase() === name.toLowerCase())) {
      alert(`${name} zaten mevcut`);
      return;
    }

    dispatch(addContact({ name, number }));

    form.reset();
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <input className={css.input} name="name" placeholder="İsim" required />
      <input
        className={css.input}
        name="number"
        placeholder="Telefon"
        required
      />
      <button className={css.button} type="submit">
        Ekle
      </button>
    </form>
  );
}