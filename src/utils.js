import { format } from "date-fns";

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

export { save, load, formatDate }; 