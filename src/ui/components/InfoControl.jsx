function InfoComponent({ handleFullNameChange, handleDegreeChange, handleAddressChange, handleEmailChange }) {
    return (
        <div className="info-controls">

            <div className="info-controls__header raised">
				<h2>Basic Information</h2>
			</div>

            <div className="infoItem raised">
                <label>
                    Full name:{" "}
                    <input
                        className="inset"
                        onChange={handleFullNameChange}
                        type="text"
                        id="first-name"
                        name="first-name"
                    />
                </label>
                <label>
                    Degree:{" "}
                    <input
                        className="inset"
                        onChange={handleDegreeChange}
                        type="text"
                        id="degree"
                        name="degree"
                    />
                </label>
                <label>
                    Address:{" "}
                    <input
                        className="inset"
                        onChange={handleAddressChange}
                        type="text"
                        id="address"
                        name="address"
                    />
                </label>
                <label>
                    Email:{" "}
                    <input
                        className="inset"
                        onChange={handleEmailChange}
                        type="email"
                        id="email"
                        name="email"
                    />
                </label>
            </div>
        </div>
    );
}

export default InfoComponent;