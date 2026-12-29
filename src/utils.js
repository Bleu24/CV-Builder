import { compareAsc, format } from "date-fns";

function save(info, sections) {

    try {
        if (info && sections && typeof info === "object" && sections?.length != 0) {

            const stringifiedInfo = JSON.stringify(info);
            const stringifiedSections = JSON.stringify(sections);

            localStorage.setItem("personalInfo", stringifiedInfo);
            localStorage.setItem("personalExperiences", stringifiedSections)

        } else throw `info: ${info} and sections: ${sections} are invalid`;
    } catch (error) {
        console.error(error);
    }

}

function load(type) {

    if (type === "info") {
        const savedInfo = localStorage.getItem("personalInfo") || false;

        if (!savedInfo) return false;

        const parsedInfo = JSON.parse(savedInfo);
        return parsedInfo;
    } else if (type === "sections") {
        const savedSections = localStorage.getItem("personalExperiences") || false;

        if (!savedSections) return false;

        const parsedSections = JSON.parse(savedSections);

        return parsedSections;

    } else return false;

}

function formatDate(date) {

    if (!date) return false;

    const [year, month, day] = date.split("-");

    return format(new Date(year, month - 1, day), "LLL dd, y");

}

function validateDate({ startDate, endDate }) {

    const result = compareAsc(startDate, endDate); 

    switch (result) {
        case -1: 
            break;
        case 1: {
            const dateErr = new Error("Impossible start and end dates!");
            console.error(dateErr);
            break;
        }
        case 0: 
            console.warn("Although this is valid, putting a 0-day job is pointless");
            break;
        default:
            if (!startDate || !endDate) return;
    }
}

export { save, load, formatDate, validateDate }; 