import { useParams } from "react-router-dom";
import { useLazyGetFormByIdQuery, useSubmitResponseMutation } from "../../types/graphql";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store";
import { setCurrentForm } from "../../store/slices/formSlice";
import { mapBackendTypeToEnum } from "../../helper/transformData";
import { setResponse } from "../../store/slices/responsesSlice";
import styles from './FillForm.module.css';

export const FillForm = () => {
    const { id } = useParams();
    const dispatch = useDispatch<AppDispatch>();
    const currentForm = useSelector((state: RootState) => state.form.currentForm);
    const [getFormById, { data, isLoading, error }] = useLazyGetFormByIdQuery();
    const [submitResponse] = useSubmitResponseMutation();
    const [answers, setAnswers] = useState<{ [questionId: string]: string | string[] }>({});

    useEffect(() => {
        if (id) getFormById({ id });
    }, [id]);

    useEffect(() => {
        if (data?.form) dispatch(setCurrentForm(data.form));
    }, [data, dispatch]);

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p>Error!</p>;
    if (!currentForm) return <p>Form not found</p>;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentForm) return;

        const formattedAnswers = currentForm.questions.map(q => {
            const value = answers[q.id];
            const qType = mapBackendTypeToEnum(q.type);
            return qType === "text" || qType === "date"
                ? { questionId: q.id, value: value as string }
                : { questionId: q.id, values: value as string[] };
        });

        try {
            await submitResponse({ formId: currentForm.id, answers: formattedAnswers }).unwrap();

            alert('Form submitted successfully');
            setAnswers({});
            dispatch(setResponse({ formId: currentForm.id, answers: formattedAnswers }));

        } catch (err) {
            console.error('Failed to submit:', err);
            alert('Error submitting form');
        }

    };

    return (
        <form onSubmit={handleSubmit} className={styles.formContainer}>
            <h1 className={styles.formTitle}>{currentForm.title}</h1>
            <p className={styles.formDescription}>{currentForm.description}</p>

            {currentForm.questions.map(q => {
                const qType = mapBackendTypeToEnum(q.type);
                return (
                    <div key={q.id} className={styles.question}>
                        <p className={styles.questionText}>{q.text}</p>

                        {(qType === "text" || qType === "date") && (
                            <input
                                type={qType}
                                placeholder="Type your answer..."
                                className={styles.inputText}
                                value={answers[q.id] || ""}
                                onChange={e =>
                                    setAnswers(prev => ({ ...prev, [q.id]: e.target.value }))
                                }
                            />
                        )}

                        {(qType === "radio" || qType === "checkbox") && q.options?.length! > 0 && (
                            <div className={styles.optionsList}>
                                {q.options!.map((option, index) => {
                                    const inputId = `${q.id}-${index}`;
                                    const isChecked =
                                        qType === "radio"
                                            ? answers[q.id] === option
                                            : (answers[q.id] as string[] | undefined)?.includes(option) || false;

                                    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                                        if (qType === "radio") {
                                            setAnswers(prev => ({ ...prev, [q.id]: option }));
                                        } else {
                                            setAnswers(prev => {
                                                const current = (prev[q.id] as string[] | undefined) || [];
                                                return e.target.checked
                                                    ? { ...prev, [q.id]: [...current, option] }
                                                    : { ...prev, [q.id]: current.filter(o => o !== option) };
                                            });
                                        }
                                    };

                                    return (
                                        <div key={inputId} className={styles.optionItem}>
                                            <input
                                                type={qType}
                                                id={inputId}
                                                name={qType === "radio" ? q.id : `${q.id}-${index}`}
                                                value={option}
                                                checked={isChecked}
                                                onChange={handleChange}
                                                className={styles.optionInput}
                                            />
                                            <label htmlFor={inputId}>{option}</label>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                );
            })}

            <button type="submit" className={styles.submitButton}>Send responses</button>
        </form>
    );
};