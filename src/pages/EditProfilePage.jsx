import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import './ProfilePage.css';

const DEFAULT_AVATAR = '/img/Profile_Placeholder.png';
const SPORTS = ['Baseball', 'Basketball', 'Football', 'Volleyball', 'Soccer', 'Tennis', 'Frisbee', 'Ping-pong', 'Pickleball'];
const SOCIAL_TAGS = ['Outgoing', 'Athletic', 'Easygoing', 'Competitive', 'Team Player'];
const SKILL_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

function TagPicker({ title, options, selected, onToggle }) {
  return (
    <fieldset className="profile-tag-group">
      <legend>{title}</legend>
      <div className="profile-tag-options">
        {options.map((tag) => (
          <button
            key={tag}
            type="button"
            className="profile-tag-button"
            aria-pressed={selected.includes(tag)}
            onClick={() => onToggle(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default function EditProfilePage({ profile, onSave }) {
  const [draft, setDraft] = useState({
    ...profile,
    sports: profile.sports || [],
    socialTags: profile.socialTags || [],
    skillLevels: profile.skillLevels || [],
  });
  const [photoLoading, setPhotoLoading] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const navigate = useNavigate();

  function handleNameChange(event) {
    const name = event.target.value;
    setDraft((current) => ({ ...current, name }));
  }

  function toggleTag(field, tag) {
    setDraft((current) => {
      const selected = current[field] || [];
      const nextSelected = selected.includes(tag)
        ? selected.filter((selectedTag) => selectedTag !== tag)
        : [...selected, tag];
      return { ...current, [field]: nextSelected };
    });
  }

  function handlePhotoChange(event) {
    const file = event.target.files[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    setPhotoError('');
    setPhotoLoading(true);
    reader.onload = () => {
      setDraft((current) => ({ ...current, avatarUrl: reader.result }));
    };
    reader.onerror = () => {
      setPhotoError('Could not read that image. Please try another file.');
    };
    reader.onloadend = () => {
      setPhotoLoading(false);
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (photoLoading || photoError) {
      return;
    }
    onSave({ ...draft, name: draft.name.trim() });
    navigate('/profile');
  }

  return (
    <main>
      <header className="profile-header">
        <h1>Edit Profile</h1>
      </header>
      <form className="profile-preferences" onSubmit={handleSubmit}>
        <div className="profile-tag-group">
          <img
            className="profile-picture"
            src={draft.avatarUrl || DEFAULT_AVATAR}
            alt="Profile photo preview"
          />
          <div>
            <label htmlFor="profile-photo">Change Profile Photo</label>
            <input
              id="profile-photo"
              type="file"
              accept="image/*"
              disabled={photoLoading}
              onChange={handlePhotoChange}
            />
          </div>
          {photoError && <p role="alert">{photoError}</p>}
        </div>

        <div className="profile-tag-group">
          <label htmlFor="profile-name">Display Name</label>
          <input
            id="profile-name"
            type="text"
            value={draft.name}
            onChange={handleNameChange}
          />
        </div>

        <TagPicker
          title="My Sports"
          options={SPORTS}
          selected={draft.sports}
          onToggle={(tag) => toggleTag('sports', tag)}
        />
        <TagPicker
          title="My Skill Levels"
          options={SKILL_LEVELS}
          selected={draft.skillLevels}
          onToggle={(tag) => toggleTag('skillLevels', tag)}
        />
        <TagPicker
          title="My Social Tags"
          options={SOCIAL_TAGS}
          selected={draft.socialTags}
          onToggle={(tag) => toggleTag('socialTags', tag)}
        />

        <div className="profile-tag-options">
          <button
            type="submit"
            className="profile-tag-button"
            disabled={photoLoading || Boolean(photoError)}
          >
            Save Changes
          </button>
          <Link to="/profile" className="profile-tag-button">
            Cancel
          </Link>
        </div>
      </form>
    </main>
  );
}