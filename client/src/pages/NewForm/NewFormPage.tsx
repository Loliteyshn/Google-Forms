import { useState } from "react";
import { useFormQuestions } from "../../hooks/useFormQuestions";
import { Questions } from "../../components/Questions/Questions";
import { QuestionType, useCreateFormMutation } from "../../types/graphql";
import styles from './NewForm.module.css'


type FormDetails = {
    title: string,
    description?: string
}

const FrontToBackendTypeMap = {
    text: QuestionType.Text,
    radio: QuestionType.MultipleChoice,
    checkbox: QuestionType.Checkbox,
    date: QuestionType.Date,
} as const

export const NewFormPage = () => {
    const [formDetails, setFormDetails] = useState<FormDetails>({
        title: '',
        description: ''
    })
    const { addQuestion, questions, setQuestions, updateQuestionOptions } = useFormQuestions();
    const [createForm] = useCreateFormMutation()

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!formDetails.title.trim()) {
            alert('Title is required');
        }

        for (const q of questions) {
            if (!q.text.trim()) {
                alert("All questions must have text.");
                return;
            }

            if ((q.type === "radio" || q.type === "checkbox")) {
                if (!q.options || q.options.length === 0) {
                    alert("Radio/Checkbox questions must have at least one option.");
                    return;
                }

                for (const opt of q.options) {
                    if (!opt.trim()) {
                        alert("Options cannot be empty.");
                        return;
                    }
                }
            }
        }

        const formattedQuestions = questions.map(q => ({
            text: q.text,
            type: FrontToBackendTypeMap[q.type],
            options: q.options.length > 0 ? q.options : undefined
        }))

        const form = await createForm({
            title: formDetails.title,
            description: formDetails.description,
            questions: formattedQuestions,
        })
        console.log(form);

    };


    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Create New Form</h2>

            <form onSubmit={onSubmit} className={styles.formGroup}>
                <input
                    className={styles.inputField}
                    type="text"
                    placeholder="Title"
                    value={formDetails?.title || ''}
                    onChange={e => setFormDetails(prev => ({ ...prev, title: e.target.value }))}
                />
                <input
                    className={styles.inputField}
                    type="text"
                    placeholder="Description"
                    value={formDetails?.description || ''}
                    onChange={e => setFormDetails(prev => ({ ...prev, description: e.target.value }))}
                />

                <button type="button" className={styles.addQuestionBtn} onClick={addQuestion}>
                    + Add Question
                </button>

                <Questions
                    questions={questions}
                    setQuestions={setQuestions}
                    updateQuestionOptions={updateQuestionOptions}
                />

                <button type="submit" className={styles.submitBtn}>
                    Create Form
                </button>
            </form>
        </div>
    );
};