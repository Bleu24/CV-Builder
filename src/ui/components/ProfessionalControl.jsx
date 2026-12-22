function ProfessionalItem({
	id,
	idx,
	accomplishments,
	handleOrgChange,
	handleStartDateChange,
	handleEndDateChange,
	handleProfAddressChange,
	handleRoleChange,
	handleAddAccomplishments,
	handleAccomplishmentChange,
	handleDeleteItem,
	handleDeleteExperience
}) {

	return (
		<div key={id} className="professionalItem" id={id}>
			<div className="professionalItem--header">
				<h2 className="educationItem--label">{`Professional Experience #${idx + 1}`}</h2>
				<button onClick={handleDeleteItem}>Delete</button>
			</div>
			<label htmlFor={`organizationName-${id}`}>
				Organization Name: {" "}
				<input
					type="text"
					name={`organizationName-${id}`}
					id={`organizationName-${id}`}
					onChange={handleOrgChange}
				/>
			</label>

			<div className="address">
				<label htmlFor="city">
					City: <input onChange={handleProfAddressChange} type="text" name="city" />
				</label>
				<label htmlFor="state">
					State: <input onChange={handleProfAddressChange} type="text" name="state" />
				</label>
				<label htmlFor="country">
					Country: {" "}
					<input onChange={handleProfAddressChange} type="text" name="country" />
				</label>
			</div>

			<div className="date-picker">
				<label htmlFor={`startDate-${id}`}>
					Start Date: {" "}
					<input onChange={handleStartDateChange} type="date" name={`startDate-${id}`} id={`startDate-${id}`} />
				</label>
				<label htmlFor={`endDate-${id}`}>
					End Date: {" "}
					<input onChange={handleEndDateChange} type="date" name={`endDate-${id}`} id={`endDate-${id}`} />
				</label>
			</div>

			<label htmlFor={`role-${id}`}>
				Role: <input onChange={handleRoleChange} type="text" name={`role-${id}`} id={`role-${id}`} />
			</label>

			<div className="accomplishments">
				<div className="accomplishments__header">
					<h3 className="accomplishments__heading">Accomplishments</h3>
					<button onClick={handleAddAccomplishments}>Add Accomplishment</button>
				</div>

				{
					accomplishments && accomplishments.map((accomplishment, index) => (
						<div key={accomplishment.id} className="accomplishment-item">
							<label key={accomplishment.id}>
								{`Accomplishment ${index + 1}: `}
								<input
									onChange={handleAccomplishmentChange}
									type="text"
									name={`accomplishment-${accomplishment.id}`}
									id={accomplishment.id}
								/>
							</label>
							<button onClick={handleDeleteExperience} className="btn-delete">Delete</button>
						</div>
					))
				}
			</div>
		</div>
	);
}

function ProfessionalComponent({
	onClick,
	professionalItems,
	handleOrgChange,
	handleStartDateChange,
	handleEndDateChange,
	handleProfAddressChange,
	handleRoleChange,
	handleAddAccomplishments,
	handleAccomplishmentChange,
	handleDeleteItem,
	handleDeleteExperience
}) {

	return (
		<div className="professional-controls">
			<div className="professional-controls__header">
				<h2>Professional Experience</h2>
				<button onClick={onClick}>Add Item</button>
			</div>

			{professionalItems.map((professionalItem, idx) => (
				<ProfessionalItem
					id={professionalItem.id}
					idx={idx}
					accomplishments={professionalItem.accomplishments}
					key={professionalItem.id}
					handleOrgChange={handleOrgChange}
					handleStartDateChange={handleStartDateChange}
					handleEndDateChange={handleEndDateChange}
					handleProfAddressChange={handleProfAddressChange}
					handleRoleChange={handleRoleChange}
					handleAddAccomplishments={handleAddAccomplishments}
					handleAccomplishmentChange={handleAccomplishmentChange}
					handleDeleteItem={handleDeleteItem}
					handleDeleteExperience={handleDeleteExperience}
				/>
			))}
		</div>
	);
}

export default ProfessionalComponent;
