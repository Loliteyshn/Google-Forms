import React from "react";
import styles from './QuestionsOptions.module.css'

type Props = {
    inputType: "text" | "radio" | "checkbox" | "date";
    options: string[];
    onOptionsChange: (opts: string[]) => void;
};

export const QuestionOptions = ({ inputType, options, onOptionsChange }: Props) => {
    const handleOptionChange = (index: number, value: string) => {
        const updated = [...options];
        updated[index] = value;
        onOptionsChange(updated);
    };

    const addOption = () => {
        onOptionsChange([...options, ""]);
    };

    const removeOption = (index: number) => {
        onOptionsChange(options.filter((_, i) => i !== index));
    };

    return (
        <div className={styles.container}>
            {(inputType === "text" || inputType === "date") && (
                <input
                    type={inputType}
                    placeholder="User will type answer here"
                    disabled
                    className={styles.inputDisabled}
                />
            )}

            {(inputType === "radio" || inputType === "checkbox") && (
                <div className={styles.optionsList}>
                    {options.map((option, index) => (
                        <div key={index} className={styles.optionItem}>
                            <input type={inputType} disabled />
                            <input
                                type="text"
                                value={option}
                                placeholder={`Option ${index + 1}`}
                                onChange={(e) => handleOptionChange(index, e.target.value)}
                                className={styles.optionInput}
                            />
                            <button
                                type="button"
                                onClick={() => removeOption(index)}
                                className={`${styles.button} ${styles.removeButton}`}
                            >
                                Remove
                            </button>
                        </div>
                    ))}

                    <button type="button" onClick={addOption} className={styles.button}>
                        + Add Option
                    </button>
                </div>
            )}
        </div>
    );
};