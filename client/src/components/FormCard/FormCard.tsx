import styles from "./FormCard.module.css";
import type { Form } from "../../types/graphql";
import { useNavigate } from "react-router-dom";

export const FormCard = ({ form }: { form?: Form }) => {
    const navigate = useNavigate();

    return (
        <div className={styles.card}>
            {form
                ? <><h2 className={styles.title}>{form.title}</h2>
                    <p className={styles.description}>
                        {form.description ?? "No description"}
                    </p>
                    <div className={styles.actions}>
                        <button className={styles.viewForm} onClick={() => navigate(`/forms/${form.id}/fill`)}>View Form</button>
                        <button className={styles.viewResponses} onClick={() => navigate(`/forms/${form.id}/responses`)}>View Responses</button>
                    </div>
                </>
                : <div className={styles.addButtonContainer}>
                    <span onClick={() => navigate('/forms/new')} className={styles.addButton} >+</span>
                </div>
            }
        </div>
    );
};