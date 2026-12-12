import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import './ProfilePage.css';

const DEFAULT_AVATAR = '/img/Profile_Placeholder.png';
const AVATAR_OPTIONS = [
  { id: 'avatar-default', label: 'Default avatar', value: '' },
  { id: 'avatar-robot-1', label: 'Robot 1', value: '/img/avatars/bottts-1796889046052.png' },
  { id: 'avatar-robot-2', label: 'Robot 2', value: '/img/avatars/bottts-1796889049867.png' },
  { id: 'avatar-robot-3', label: 'Robot 3', value: '/img/avatars/bottts-1796889052990.png' },
  { id: 'avatar-robot-4', label: 'Robot 4', value: '/img/avatars/bottts-1796889056664.png' },
  { id: 'avatar-robot-5', label: 'Robot 5', value: '/img/avatars/bottts-1796889059915.png' },
  { id: 'avatar-robot-6', label: 'Robot 6', value: '/img/avatars/bottts-1796889063292.png' },
];
const SPORTS = ['Baseball', 'Basketball', 'Football', 'Volleyball', 'Soccer', 'Tennis', 'Frisbee', 'Ping-pong', 'Pickleball'];
const SOCIAL_TAGS = ['Outgoing', 'Athletic', 'Easygoing', 'Competitive', 'Team Player'];
const SKILL_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

function TagPicker({ title, options, selected, onToggle }) {
  const tagButtons = options.map((tag) => {
    return (
      <button key={tag} type="button" className="profile-tag-button" aria-pressed={selected.includes(tag)} onClick={() => {onToggle(tag);}}>
        {tag}
      </button>
    );
  });
  return (
    <fieldset className="profile-tag-group">
      <legend>{title}</legend>
      <div className="profile-tag-options">
        {tagButtons}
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
  function handleAvatarChange(event) {
    const avatarUrl = event.target.value;
    setDraft((current) => {return { ...current, avatarUrl };});
  }
  function handleSubmit(event) {
    event.preventDefault();
    onSave({ ...draft, name: draft.name.trim() });
    navigate('/profile');
  }
  const avatarChoices = AVATAR_OPTIONS.map((option) => {
    return (
    <div key={option.id}>
      <input 
        type="radio"
        id={option.id}
        name="avatar"
        value={option.value}
        checked={(draft.avatarUrl || '') === option.value}
        onChange={handleAvatarChange}/>
      <label htmlFor={option.id}>
        <img src={option.value || DEFAULT_AVATAR} alt="" width={48} height={48} />
        {' '}{option.label}
      </label>
    </div>);
  });
  return (
    <main>
      <header className="profile-header">
        <h1>Edit Profile</h1>
      </header>
      <form className="profile-preferences" onSubmit={handleSubmit}>
        <fieldset className="profile-tag-group">
          <legend>Choose an avatar</legend>
          <div className="profile-tag-options">
            {avatarChoices}
          </div>
        </fieldset>
        <div className="profile-tag-group">
          <img
            className="profile-picture"
            src={draft.avatarUrl || DEFAULT_AVATAR}
            alt="Profile photo preview"
          />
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