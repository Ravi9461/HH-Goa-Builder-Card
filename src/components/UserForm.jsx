function UserForm({ formData, onChange }) {
  return (
    <div className="user-form">

      <div className="form-heading">
        <p className="form-eyebrow">
          BUILDER DETAILS
        </p>

        <h3>
          Tell us about yourself
        </h3>

        <p>
          Add a few details to personalize your HH Goa 2026 card.
        </p>
      </div>


      {/* Full Name */}
      <div className="form-group">

        <label htmlFor="name">
          Full Name
        </label>

        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={onChange}
          placeholder="e.g. Ravi Kumar"
          maxLength={40}
          autoComplete="name"
        />

        <div className="character-count">
          {formData.name.length}/40
        </div>

      </div>


      {/* Stack / Role */}
      <div className="form-group">

        <label htmlFor="role">
          Stack / Role
        </label>

        <input
          id="role"
          type="text"
          name="role"
          value={formData.role}
          onChange={onChange}
          placeholder="e.g. Full Stack Developer"
          maxLength={40}
        />

        <div className="character-count">
          {formData.role.length}/40
        </div>

      </div>


      {/* Builder Title */}
      <div className="form-group">

        <label htmlFor="builderTitle">
          Builder Title
        </label>

        <input
          id="builderTitle"
          type="text"
          name="builderTitle"
          value={formData.builderTitle}
          onChange={onChange}
          placeholder="e.g. AI Builder"
          maxLength={30}
        />

        <div className="character-count">
          {formData.builderTitle.length}/30
        </div>

      </div>

    </div>
  );
}

export default UserForm;