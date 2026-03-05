import { type InputType, type Question } from "../../hooks/useFormQuestions";
import { QuestionOptions } from "../QuestionOptions/QuestionOptions";
import styles from './Questions.module.css'

const INPUT_TYPES = ["text", "radio", "checkbox", "date"] as const;

type Props = {
    questions: Question[],
    setQuestions: React.Dispatch<React.SetStateAction<Question[]>>,
    updateQuestionOptions: (index: number, newOptions: string[]) => void
}

export const Questions = ({ questions, setQuestions, updateQuestionOptions }: Props) => {
    return <>
        {questions.map((question, index) => (
            <div key={question.id} className={styles.questionCard}>
                <div className={styles.questionHeader}>
                    <input
                        type="text"
                        placeholder="Question text"
                        value={question.text}
                        onChange={(e) =>
                            setQuestions((prev) => {
                                const copy = [...prev];
                                copy[index].text = e.target.value;
                                return copy;
                            })
                        }
                    />

                    <select
                        value={question.type}
                        onChange={(e) => {
                            const value = e.target.value as InputType;
                            setQuestions((prev) => {
                                const copy = [...prev];
                                copy[index].type = value;
                                if (value === "text" || value === "date") {
                                    copy[index].options = [];
                                }
                                return copy;
                            });
                        }}
                    >
                        {INPUT_TYPES.map((type) => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>

                    <button onClick={() => setQuestions((prev) => prev.filter((_, i) => i !== index))}>
                        Remove
                    </button>
                </div>

                <QuestionOptions
                    inputType={question.type}
                    options={question.options}
                    onOptionsChange={(newOptions) => updateQuestionOptions(index, newOptions)}
                />
            </div>
        ))}
    </>
}