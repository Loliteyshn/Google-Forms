import { useDispatch, useSelector } from "react-redux";
import { useGetFormsQuery, type Form } from "../../types/graphql"
import type { AppDispatch, RootState } from "../../store/store";
import { useEffect } from "react";
import { setForms } from "../../store/slices/formSlice";
import { FormCard } from "../../components/FormCard/FormCard";
import styles from './Home.module.css'

export const HomePage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const list = useSelector((state: RootState) => state.form.list)
    const { data, isLoading, error } = useGetFormsQuery();

    useEffect(() => {
        if (data?.forms) {
            dispatch(setForms(data.forms));
        }
    }, [data, dispatch])

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error loading forms</p>;

    return (
        <div className={styles.container}>
            <h1>Forms</h1>
                <div className={styles.forms}>
                    <FormCard />
                    {list.map((form: Form) => (
                        <FormCard form={form} key={form.id} />
                    ))}
                </div>
        </div>
    );
}