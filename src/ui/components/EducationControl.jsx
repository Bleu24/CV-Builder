import { Trash, Plus } from "lucide-react"; 

function EducationItem({
    id,
    idx,
    awards,
    onClick,
    handleSchoolChange,
    handleAchievementChange,
    handleStartDateChange,
    handleEndDateChange,
    handleAwardChange,
    handleDeleteItem,
    handleDeleteExperience
}) {


    return (
        <div className="educationItem raised" id={id} key={id}>
            <div className="educationItem--header">
                <h2 className="educationItem--label">{`Education #${idx + 1}`}</h2>
                <button className={"btn-delete raised"} onClick={handleDeleteItem}>{<Trash/>}</button>
            </div>
            
            <label htmlFor={`schoolName-${id}`}>
                School Name: {" "}
                <input className="inset" onChange={handleSchoolChange} type="text" name={`schoolName-${id}`} id={`schoolName-${id}`} />
            </label>
            <label htmlFor={`highestAchievement-${id}`}>
                Highest Education: {" "}
                <input className="inset" onChange={handleAchievementChange} type="text" name={`highestAchievement-${id}`} id={`highestAchievement-${id}`} />
            </label>

            <div className="date-picker">
                <label htmlFor={`startDate-${id}`}>
                    Start Date:{"    "}    
                    <input className="inset" onChange={handleStartDateChange} type="date" name={`startDate-${id}`} id={`startDate-${id}`} />
                </label>
                <label htmlFor={`endDate-${id}`}>
                    End Date:{"    "}      
                    <input className="inset" onChange={handleEndDateChange} type="date" name={`endDate-${id}`} id={`endDate-${id}`} />
                </label>

            </div>

            <div className="awards">
                <div className="awards__header raised">
                    <h3 className='awards__heading'>Awards</h3>
                    <button className="btn-add raised" onClick={onClick}>{<Plus/>}</button>
                </div>

                {
                    awards && awards.map((award, idx) => (
                        <div className="award-item" key={award.id}>
                            <label>
                                {`Award ${idx + 1}: `}
                                <input className="inset" onChange={handleAwardChange} type="text" name={`award-${award.id}`} id={`${award.id}`} />
                            </label>
                            <button onClick={handleDeleteExperience} className="btn-delete raised">{<Trash/>}</button>
                        </div>
                    ))
                }

            </div>
        </div>
    );
}

function EducationComponent({ onClick, educationItems, onAddAwardClick, handleSchoolChange, handleAchievementChange, handleStartDateChange, handleEndDateChange, handleAwardChange, handleDeleteItem, handleDeleteExperience }) {

    return (
        <div className="education-controls">
            <div className="education-controls__header raised">
                <h2>Education</h2>
                <button className="btn-add raised" onClick={onClick}>{<Plus/>}</button>
            </div>

            {educationItems.map((educationItem, idx) =>
                <EducationItem
                    id={educationItem.id}
                    idx={idx}
                    key={educationItem.id}
                    onClick={onAddAwardClick}
                    awards={educationItem.awards}
                    handleSchoolChange={handleSchoolChange}
                    handleAchievementChange={handleAchievementChange}
                    handleStartDateChange={handleStartDateChange}
                    handleEndDateChange={handleEndDateChange}
                    handleAwardChange={handleAwardChange}
                    handleDeleteItem={handleDeleteItem}
                    handleDeleteExperience={handleDeleteExperience}
                />
            )}

        </div>
    );
}

export default EducationComponent;