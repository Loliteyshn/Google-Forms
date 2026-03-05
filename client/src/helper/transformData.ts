export const mapBackendTypeToEnum = (type: string) => {
    switch (type) {
        case "TEXT":
            return "text";
        case "MULTIPLE_CHOICE":
            return "radio";
        case "CHECKBOX":
            return "checkbox";
        case "DATE":
            return "date";
        default:
            throw new Error(`Unknown backend type: ${type}`);
    }
};
