import { useSelector } from "react-redux";
import { selectContacts } from "../../redux/contactsSlice";
import { selectNameFilter } from "../../redux/filtersSlice";
import Contact from "../Contact/Contact";
import css from "./ContactList.module.css";

export default function ContactList() {
  const contacts = useSelector(selectContacts);
  const filter = useSelector(selectNameFilter).toLowerCase();
  const filtered = contacts.filter((c) =>
    c.name.toLowerCase().includes(filter)
  );
  return (
    <ul className={css.list}>
      {filtered.map((c) => (
        <Contact key={c.id} contact={c} />
      ))}
    </ul>
  );
}