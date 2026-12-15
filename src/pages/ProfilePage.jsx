import './ProfilePage.css';
import { Link } from 'react-router';

function ProfileTags({ title, tags, emptyMessage }) {
  const tagItems = tags.map((tag) => {return <li key={tag}>{tag}</li>;});
  return (
    <section>
      <h2>{title}</h2>
      {tags.length > 0 ? (
        <ul className='sports-tag'>
          {tagItems}
        </ul>
      ) : (<p>{emptyMessage}</p>
      )}
    </section>
  );
}
export default function ProfilePage({ profile = {}, readOnly = false }) {
  const { name, avatarUrl, sports = [], skillLevels = [], socialTags = [] } = profile;
  return (
    <main>
      <header className='profile-header'>
        <h1>{readOnly ? 'Player Profile' : 'My Profile'}</h1>
      </header>
      <section className='profile-card' aria-label="Profile overview">
        <img className='profile-picture' src={avatarUrl || '/img/Profile_Placeholder.png'}
          alt={name ? `${name}'s profile photo` : 'Profile photo'} />
        {name && (<div className='profile-info'>
          <h2>{name}</h2>
        </div>
        )}
        {!readOnly && (
          <Link to="/profile/edit" className="edit-profile-link">
            Edit Profile
          </Link>
        )}
      </section>
      <div className="profile-preferences">
        <ProfileTags title="My Sports" tags={sports} emptyMessage="No sports added yet." />
        <ProfileTags title="My Skill Level" tags={skillLevels} emptyMessage="No skill level added yet." />
        <ProfileTags title="Social Tags" tags={socialTags} emptyMessage="No social tag added yet." />
      </div>
    </main>
  );
}